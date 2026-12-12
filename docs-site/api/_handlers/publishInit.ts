import crypto from 'node:crypto';
import type { VercelRequest, VercelResponse } from '@vercel/node';
import {
  applyCors,
  authenticateRequest,
  enforceRateLimit,
  getClientIp,
  getServiceSupabase,
  hashIpWithDailySalt,
  writeAuditLog,
} from '../_lib/server';
import {
  MAX_UPLOAD_BYTES,
  buildAssetFilename,
  checkBrandRestriction,
  isVersionStrictlyGreater,
  validateAndBuildExtensionId,
  validatePublisherDisplayName,
  validateSemver,
} from '../_lib/validation';

/**
 * POST /api/publish/init (routed via api/publish.ts)
 * Validates publisher ownership, extension ID, strict SemVer, and quotas,
 * then returns a short-lived signed upload URL directly to Supabase's private `incoming/` bucket.
 */
export async function handlePublishInit(req: VercelRequest, res: VercelResponse) {
  if (applyCors(req, res)) return;
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed. Use POST.' });
  }

  const auth = await authenticateRequest(req, 'publish');
  if (!auth.ok) {
    return res.status(auth.status).json({ error: auth.error });
  }

  const { actor } = auth;
  if (!actor.publisher) {
    return res.status(403).json({
      error: 'No publisher profile found. Claim your publisher ID and name in Profile Settings first.',
      code: 'PUBLISHER_PROFILE_MISSING',
      suggestProfileFix: true,
    });
  }

  const allowReserved = actor.isAdmin || Boolean(actor.publisher.verified);
  if (!allowReserved) {
    const displayCheck = validatePublisherDisplayName(actor.publisher.display_name || '', {
      allowReserved: false,
    });
    if (!displayCheck.ok) {
      return res.status(400).json({
        error: `${displayCheck.error} Update your display name in Profile Settings before publishing.`,
        code: displayCheck.code || 'RESERVED_MONO_STUDIO',
        suggestProfileFix: true,
      });
    }
  }

  const ipHash = hashIpWithDailySalt(getClientIp(req));
  const withinLimit = await enforceRateLimit(`publish_init:${actor.userId}`, 3600, 20);
  if (!withinLimit) {
    return res.status(429).json({ error: 'Publish rate limit exceeded (max 20 uploads/hour).' });
  }

  const body = (req.body || {}) as Record<string, unknown>;
  const manifestIdRaw = String(body.manifestId || body.id || '').trim();
  const manifestPublisherRaw = String(body.manifestPublisher || '').trim();
  const versionRaw = String(body.version || '').trim();
  const sizeBytes = Number(body.sizeBytes || 0);
  const categoryOverride = typeof body.category === 'string' ? body.category.trim().slice(0, 40) : undefined;
  const changelogNotes = typeof body.changelog === 'string' ? body.changelog.slice(0, 32000) : undefined;

  if (!allowReserved && manifestPublisherRaw) {
    const pubManifestCheck = checkBrandRestriction(manifestPublisherRaw);
    if (pubManifestCheck.restricted) {
      return res.status(400).json({
        error: `${pubManifestCheck.reason} Check your manifest.json and Profile Settings.`,
        code: pubManifestCheck.code || 'RESERVED_MONO_STUDIO',
        suggestProfileFix: true,
      });
    }
  }

  const idCheck = validateAndBuildExtensionId(actor.publisher.publisher_id, manifestIdRaw, {
    allowReserved,
    allowImitatedPrefix: actor.isAdmin,
  });
  if (!idCheck.ok || !idCheck.value) {
    const isBrandOrProfileIssue =
      idCheck.code === 'RESERVED_MONO_STUDIO' ||
      idCheck.code === 'RESERVED_NAMESPACE' ||
      idCheck.code === 'INVALID_FORMAT';
    return res.status(400).json({
      error: idCheck.error,
      code: idCheck.code,
      suggestProfileFix: isBrandOrProfileIssue,
    });
  }

  const verCheck = validateSemver(versionRaw);
  if (!verCheck.ok || !verCheck.value) {
    return res.status(400).json({ error: verCheck.error });
  }

  if (!Number.isFinite(sizeBytes) || sizeBytes <= 0 || sizeBytes > MAX_UPLOAD_BYTES) {
    return res.status(400).json({
      error: `Package size must be between 1 byte and ${Math.round(MAX_UPLOAD_BYTES / (1024 * 1024))} MB.`,
    });
  }

  const { registryId, publisher } = idCheck.value;
  const version = verCheck.value;
  const sb = getServiceSupabase();

  const { data: existingExt } = await sb
    .from('extensions')
    .select('id, owner_id, latest_version, status')
    .eq('id', registryId)
    .maybeSingle();

  if (existingExt) {
    if (existingExt.owner_id !== actor.userId && !actor.isAdmin) {
      return res.status(403).json({
        error: `Extension ID "${registryId}" is owned by another publisher.`,
      });
    }
    if (existingExt.status === 'removed' && !actor.isAdmin) {
      return res.status(409).json({
        error: `Extension "${registryId}" was removed and cannot be republished with the same ID.`,
      });
    }
    if (
      existingExt.status === 'active' &&
      existingExt.latest_version &&
      !isVersionStrictlyGreater(version, existingExt.latest_version)
    ) {
      return res.status(409).json({
        error: `Version ${version} must be strictly greater than latest published version ${existingExt.latest_version}. Published versions are immutable.`,
      });
    }
  }

  const { data: existingVer } = await sb
    .from('extension_versions')
    .select('id, status, created_at, updated_at, incoming_object_path')
    .eq('ext_id', registryId)
    .eq('version', version)
    .maybeSingle();

  let replacedPrevious = false;
  let replacedStatus: string | null = null;

  if (existingVer) {
    if (existingVer.status === 'published' || existingVer.status === 'yanked') {
      return res.status(409).json({
        error: `Version ${version} of "${registryId}" already exists and is immutable. Bump manifest.version to publish an update.`,
      });
    }
    if (existingVer.status === 'pending_review') {
      return res.status(409).json({
        error: `Version ${version} of "${registryId}" is awaiting review.`,
      });
    }
    // Unfinished / failed / rejected / processing builds are never live in the store —
    // replace them cleanly so publishers never need to bump manifest.version after a build error.
    replacedPrevious = true;
    replacedStatus = existingVer.status;
    if (existingVer.incoming_object_path) {
      await sb.storage.from('incoming').remove([existingVer.incoming_object_path]).catch(() => {});
    }
    await sb.from('extension_versions').delete().eq('id', existingVer.id);
  }

  if (!existingExt) {
    const { error: insertExtErr } = await sb.from('extensions').insert({
      id: registryId,
      publisher,
      owner_id: actor.userId,
      name: registryId.split('.').pop() || registryId,
      short_description: '',
      category: categoryOverride || 'Other',
      is_verified: actor.publisher.verified,
      status: 'hidden',
    });
    if (insertExtErr) {
      return res.status(500).json({ error: `Failed to initialize extension record: ${insertExtErr.message}` });
    }
  }

  const uploadId = crypto.randomUUID();
  const callbackNonce = crypto.randomBytes(24).toString('hex');
  const registryRepo = process.env.REGISTRY_REPO || 'monostudio-in/extension-registry';
  const assetName = buildAssetFilename(registryId, version);
  const incomingPath = `${uploadId}/${assetName}`;

  const { data: signedData, error: signErr } = await sb.storage
    .from('incoming')
    .createSignedUploadUrl(incomingPath);

  if (signErr || !signedData?.signedUrl) {
    return res.status(500).json({
      error: `Failed to issue signed upload URL (ensure private "incoming" bucket exists): ${signErr?.message || 'unknown error'}`,
    });
  }

  const { error: verInsertErr } = await sb.from('extension_versions').insert({
    ext_id: registryId,
    version,
    status: 'processing',
    registry_repo: registryRepo,
    upload_id: uploadId,
    callback_nonce: callbackNonce,
    incoming_object_path: incomingPath,
    changelog: changelogNotes || null,
    manifest: categoryOverride ? { categoryOverride } : {},
  });

  if (verInsertErr) {
    return res.status(409).json({ error: `Failed to reserve version ${version}: ${verInsertErr.message}` });
  }

  await writeAuditLog(
    actor.userId,
    'publish.init',
    `${registryId}@${version}`,
    { uploadId, sizeBytes, authMethod: actor.authMethod },
    ipHash,
  );

  return res.status(200).json({
    uploadId,
    registryId,
    version,
    incomingPath,
    uploadUrl: signedData.signedUrl,
    token: signedData.token,
    expiresInSeconds: 600,
    replacedPrevious,
    replacedStatus,
    notice: replacedPrevious
      ? `Replaced previous unfinished v${version} (${replacedStatus}) build — no version bump needed.`
      : undefined,
  });
}
