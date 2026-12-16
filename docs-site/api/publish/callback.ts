import type { VercelRequest, VercelResponse } from '@vercel/node';
import {
  getServiceSupabase,
  sendOpsAlert,
  verifyHmacCallbackSignature,
  writeAuditLog,
} from '../_lib/server';
import { validateTextFields } from '../_lib/validation';

export const config = {
  api: {
    bodyParser: false,
  },
};

async function readRawBody(req: VercelRequest): Promise<string> {
  if (typeof req.body === 'string') return req.body;
  if (Buffer.isBuffer(req.body)) return req.body.toString('utf8');
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk, 'utf8') : chunk);
  }
  return Buffer.concat(chunks).toString('utf8');
}

/**
 * POST /api/publish/callback
 * Receives HMAC-signed completion/rejection payloads from the GitHub Actions worker.
 * - Verifies HMAC(timestamp.uploadId.nonce.sha256(rawBody)) with <= 5 min skew and constant-time compare
 * - Only mutates uploads currently in `processing` (idempotent on exact repeat)
 * - Cleans up temporary `incoming/` Storage object
 */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed.' });
  }

  const rawBody = await readRawBody(req);
  const timestamp = String(req.headers['x-mono-timestamp'] || '');
  const uploadId = String(req.headers['x-mono-upload-id'] || '');
  const nonce = String(req.headers['x-mono-nonce'] || '');
  const signature = String(req.headers['x-mono-signature'] || '');
  const secret = process.env.WEBHOOK_HMAC_SECRET || '';

  const sigCheck = verifyHmacCallbackSignature({
    secret,
    timestamp,
    uploadId,
    nonce,
    signature,
    rawBody,
  });

  if (!sigCheck.ok) {
    return res.status(401).json({ error: sigCheck.error || 'Unauthorized callback.' });
  }

  let payload: Record<string, any>;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return res.status(400).json({ error: 'Malformed JSON body.' });
  }

  const sb = getServiceSupabase();
  const { data: verRow, error: verErr } = await sb
    .from('extension_versions')
    .select('id, ext_id, version, status, callback_nonce, incoming_object_path, extensions!inner(owner_id, publisher, is_verified, status)')
    .eq('upload_id', uploadId)
    .maybeSingle();

  if (verErr || !verRow) {
    return res.status(404).json({ error: 'Upload record not found.' });
  }

  if (!verRow.callback_nonce || verRow.callback_nonce !== nonce) {
    return res.status(401).json({ error: 'Callback nonce mismatch.' });
  }

  // Idempotent on exact replay after completion
  if (verRow.status !== 'processing') {
    return res.status(200).json({
      ok: true,
      idempotent: true,
      status: verRow.status,
    });
  }

  // Always clean up temporary incoming object once worker reports back
  const cleanupIncoming = async () => {
    if (verRow.incoming_object_path) {
      await sb.storage.from('incoming').remove([verRow.incoming_object_path]).catch(() => {});
    }
  };

  if (payload.outcome !== 'published') {
    const reason = String(payload.rejectionReason || 'Package validation failed.').slice(0, 1000);
    await sb
      .from('extension_versions')
      .update({
        status: payload.outcome === 'failed' ? 'failed' : 'rejected',
        rejection_reason: reason,
        updated_at: new Date().toISOString(),
      })
      .eq('id', verRow.id);

    await cleanupIncoming();
    await writeAuditLog(null, 'publish.rejected', `${verRow.ext_id}@${verRow.version}`, { uploadId, reason });

    if (payload.outcome === 'failed') {
      await sendOpsAlert(`Publish pipeline error: ${verRow.ext_id}@${verRow.version}`, reason);
    }

    return res.status(200).json({ ok: true, status: payload.outcome === 'failed' ? 'failed' : 'rejected' });
  }

  // Validate callback fields before committing published state
  const textCheck = validateTextFields({
    name: payload.name,
    shortDescription: payload.shortDescription,
    category: payload.category,
    tags: payload.tags,
  });
  if (!textCheck.ok || !textCheck.value) {
    await sb
      .from('extension_versions')
      .update({ status: 'rejected', rejection_reason: textCheck.error })
      .eq('id', verRow.id);
    await cleanupIncoming();
    return res.status(200).json({ ok: true, status: 'rejected', reason: textCheck.error });
  }

  const sha256 = String(payload.sha256 || '').toLowerCase();
  if (!/^[0-9a-f]{64}$/.test(sha256)) {
    return res.status(400).json({ error: 'Invalid SHA-256 hash in callback payload.' });
  }

  // Optional first-time publisher review queue (feature flag OFF by default at launch)
  const extInfo = Array.isArray(verRow.extensions) ? verRow.extensions[0] : verRow.extensions;
  const reviewQueueEnabled = process.env.FIRST_TIME_REVIEW_QUEUE === 'true';
  let finalStatus: 'published' | 'pending_review' = 'published';

  if (reviewQueueEnabled && !extInfo?.is_verified) {
    const { count } = await sb
      .from('extension_versions')
      .select('id', { count: 'exact', head: true })
      .eq('ext_id', verRow.ext_id)
      .eq('status', 'published');
    if (!count || count === 0) {
      finalStatus = 'pending_review';
    }
  }

  const nowIso = new Date().toISOString();
  const { error: updateVerErr } = await sb
    .from('extension_versions')
    .update({
      status: finalStatus,
      release_tag: String(payload.releaseTag || `${verRow.ext_id}@${verRow.version}`),
      file_url: String(payload.fileUrl || ''),
      sha256,
      size_bytes: Number(payload.sizeBytes || 0),
      min_app_version: payload.minAppVersion ? String(payload.minAppVersion).slice(0, 32) : null,
      manifest: payload.manifest && typeof payload.manifest === 'object' ? payload.manifest : {},
      manifest_nls: payload.manifestNls && typeof payload.manifestNls === 'object' ? payload.manifestNls : {},
      readme: typeof payload.readme === 'string' ? payload.readme : null,
      changelog: typeof payload.changelog === 'string' ? payload.changelog : null,
      license: typeof payload.license === 'string' ? payload.license : null,
      rejection_reason: null,
      published_at: finalStatus === 'published' ? nowIso : null,
      updated_at: nowIso,
    })
    .eq('id', verRow.id);

  if (updateVerErr) {
    await sendOpsAlert(`Callback DB error: ${verRow.ext_id}@${verRow.version}`, updateVerErr.message);
    return res.status(500).json({ error: `Failed to commit version metadata: ${updateVerErr.message}` });
  }

  if (finalStatus === 'published') {
    await sb
      .from('extensions')
      .update({
        name: textCheck.value.name,
        short_description: textCheck.value.shortDescription,
        category: textCheck.value.category,
        tags: textCheck.value.tags,
        latest_version: verRow.version,
        icon_url: typeof payload.iconUrl === 'string' && payload.iconUrl ? payload.iconUrl : null,
        icon_url_large: typeof payload.iconUrlLarge === 'string' && payload.iconUrlLarge ? payload.iconUrlLarge : null,
        icon_color: typeof payload.iconColor === 'string' ? payload.iconColor.slice(0, 32) : null,
        icon_letter: typeof payload.iconLetter === 'string' ? payload.iconLetter.slice(0, 4) : null,
        status: 'active',
        updated_at: nowIso,
      })
      .eq('id', verRow.ext_id);
  }

  await cleanupIncoming();
  await writeAuditLog(extInfo?.owner_id || null, 'publish.completed', `${verRow.ext_id}@${verRow.version}`, {
    uploadId,
    status: finalStatus,
    sha256,
    releaseTag: payload.releaseTag,
  });

  return res.status(200).json({ ok: true, status: finalStatus });
  } catch (err: any) {
    console.error('[api/publish/callback] Unhandled error:', err);
    if (!res.headersSent) {
      return res.status(500).json({
        error: err?.message || 'Internal server error handling publish callback.',
      });
    }
  }
}
