import type { VercelRequest, VercelResponse } from '@vercel/node';
import { applyCors, getServiceSupabase } from '../_lib/server';

/**
 * GET /api/publish/status?uploadId=<uuid> (and /api/publish/status/:uploadId, routed via api/publish.ts)
 * Returns live status for CLI and Publisher Portal polling.
 */
export async function handlePublishStatus(req: VercelRequest, res: VercelResponse) {
  if (applyCors(req, res, { publicRead: true })) return;
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method Not Allowed. Use GET.' });
  }

  const uploadId = String(req.query.uploadId || '').trim();
  if (!uploadId) {
    return res.status(400).json({ error: 'uploadId query parameter is required.' });
  }

  const sb = getServiceSupabase();
  const { data, error } = await sb
    .from('extension_versions')
    .select('id, upload_id, ext_id, version, status, registry_repo, release_tag, sha256, size_bytes, rejection_reason, incoming_object_path, published_at, created_at, updated_at')
    .eq('upload_id', uploadId)
    .maybeSingle();

  if (error || !data) {
    return res.status(404).json({ error: 'Publish job not found.' });
  }

  let status = data.status;
  let rejectionReason = data.rejection_reason;

  if (status === 'processing') {
    const startedMs = new Date(data.updated_at || data.created_at || 0).getTime();
    if (Number.isFinite(startedMs) && Date.now() - startedMs > 10 * 60 * 1000) {
      status = 'failed';
      rejectionReason =
        'Publish pipeline timed out without a callback from GitHub Actions. Check workflow logs in extension-registry and retry publishing.';
      await sb
        .from('extension_versions')
        .update({
          status,
          rejection_reason: rejectionReason,
          updated_at: new Date().toISOString(),
        })
        .eq('id', data.id);
      if (data.incoming_object_path) {
        await sb.storage.from('incoming').remove([data.incoming_object_path]).catch(() => {});
      }
    }
  }

  res.setHeader('Cache-Control', 'no-store');
  return res.status(200).json({
    uploadId: data.upload_id,
    extId: data.ext_id,
    version: data.version,
    status,
    registryRepo: data.registry_repo,
    releaseTag: data.release_tag,
    sha256: data.sha256,
    sizeBytes: data.size_bytes,
    rejectionReason,
    publishedAt: data.published_at,
    createdAt: data.created_at,
    updatedAt: data.updated_at,
  });
}
