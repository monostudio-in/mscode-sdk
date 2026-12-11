import type { VercelRequest, VercelResponse } from '@vercel/node';
import { applyCors, getServiceSupabase } from '../_lib/server';

/**
 * GET /api/publish/status?uploadId=<uuid> (and rewritten from /api/publish/status/:uploadId)
 * Returns live status for CLI and Publisher Portal polling.
 */
export default async function handler(req: VercelRequest, res: VercelResponse) {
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
    .select('upload_id, ext_id, version, status, registry_repo, release_tag, sha256, size_bytes, rejection_reason, published_at, created_at, updated_at')
    .eq('upload_id', uploadId)
    .maybeSingle();

  if (error || !data) {
    return res.status(404).json({ error: 'Publish job not found.' });
  }

  res.setHeader('Cache-Control', 'no-store');
  return res.status(200).json({
    uploadId: data.upload_id,
    extId: data.ext_id,
    version: data.version,
    status: data.status,
    registryRepo: data.registry_repo,
    releaseTag: data.release_tag,
    sha256: data.sha256,
    sizeBytes: data.size_bytes,
    rejectionReason: data.rejection_reason,
    publishedAt: data.published_at,
    createdAt: data.created_at,
    updatedAt: data.updated_at,
  });
}
