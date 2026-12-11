import type { VercelRequest, VercelResponse } from '@vercel/node';
import {
  applyCors,
  authenticateRequest,
  dispatchRegistryWorkflow,
  getClientIp,
  getServiceSupabase,
  hashIpWithDailySalt,
  writeAuditLog,
} from '../_lib/server';

/**
 * POST /api/publish/finalize
 * Verifies the uploaded `.msxt` exists in private `incoming/`, generates a short-lived
 * signed download URL for the GitHub Actions worker, and dispatches `publish-extension`.
 */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (applyCors(req, res)) return;
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed. Use POST.' });
  }

  const auth = await authenticateRequest(req, 'publish');
  if (!auth.ok) {
    return res.status(auth.status).json({ error: auth.error });
  }

  const { actor } = auth;
  const uploadId = String((req.body as Record<string, unknown>)?.uploadId || '').trim();
  if (!uploadId) {
    return res.status(400).json({ error: 'uploadId is required.' });
  }

  const sb = getServiceSupabase();
  const { data: verRow, error: verErr } = await sb
    .from('extension_versions')
    .select('id, ext_id, version, status, registry_repo, callback_nonce, incoming_object_path, changelog, manifest, extensions!inner(owner_id, publisher)')
    .eq('upload_id', uploadId)
    .maybeSingle();

  if (verErr || !verRow) {
    return res.status(404).json({ error: 'Upload session not found.' });
  }

  const extMeta = Array.isArray(verRow.extensions) ? verRow.extensions[0] : verRow.extensions;
  if (extMeta?.owner_id !== actor.userId && !actor.isAdmin) {
    return res.status(403).json({ error: 'Forbidden: you do not own this upload session.' });
  }

  if (verRow.status !== 'processing') {
    // Idempotent response when already finalized/completed
    return res.status(200).json({
      uploadId,
      extId: verRow.ext_id,
      version: verRow.version,
      status: verRow.status,
      statusUrl: `/api/publish/status?uploadId=${encodeURIComponent(uploadId)}`,
    });
  }

  if (!verRow.incoming_object_path) {
    return res.status(400).json({ error: 'Upload session has no incoming object path.' });
  }

  // Generate short-lived signed download URL (15 minutes) for GitHub Actions runner
  const { data: signedDownload, error: dlErr } = await sb.storage
    .from('incoming')
    .createSignedUrl(verRow.incoming_object_path, 900);

  if (dlErr || !signedDownload?.signedUrl) {
    return res.status(400).json({
      error: 'Uploaded package not found in incoming storage. Complete the PUT upload before finalizing.',
    });
  }

  const siteUrl = (process.env.SITE_URL || 'https://monostudio-code.vercel.app').replace(/\/+$/, '');
  const dispatchRes = await dispatchRegistryWorkflow(
    'publish-extension',
    {
      upload_id: uploadId,
      ext_id: verRow.ext_id,
      publisher: extMeta?.publisher || verRow.ext_id.split('.')[0],
      version: verRow.version,
      nonce: verRow.callback_nonce,
      incoming_download_url: signedDownload.signedUrl,
      callback_url: `${siteUrl}/api/publish/callback`,
      category_override: (verRow.manifest as Record<string, unknown>)?.categoryOverride || '',
      changelog_override: verRow.changelog || '',
    },
    verRow.registry_repo,
  );

  if (!dispatchRes.ok) {
    await sb
      .from('extension_versions')
      .update({ status: 'failed', rejection_reason: dispatchRes.error || 'Failed to dispatch build worker.' })
      .eq('id', verRow.id);
    return res.status(502).json({ error: dispatchRes.error || 'Failed to dispatch publish pipeline.' });
  }

  const ipHash = hashIpWithDailySalt(getClientIp(req));
  await writeAuditLog(
    actor.userId,
    'publish.finalize',
    `${verRow.ext_id}@${verRow.version}`,
    { uploadId, registryRepo: verRow.registry_repo },
    ipHash,
  );

  return res.status(202).json({
    uploadId,
    extId: verRow.ext_id,
    version: verRow.version,
    status: 'processing',
    statusUrl: `/api/publish/status?uploadId=${encodeURIComponent(uploadId)}`,
  });
}
