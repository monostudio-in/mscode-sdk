import type { VercelRequest, VercelResponse } from '@vercel/node';
import { applyCors, getServiceSupabase } from './_lib/server';
import { validateRegistryId } from './_lib/validation';

/**
 * GET /api/versions/:id/:version  (rewritten to /api/versions?id=:id&version=:version)
 * Authoritative HTTPS metadata endpoint used by the Mono Studio installer BEFORE downloading
 * so SHA-256, size_bytes, min_app_version, and yank status are verified independently of 302 redirects.
 */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (applyCors(req, res, { publicRead: true })) return;
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method Not Allowed.' });
  }

  const extIdRaw = String(req.query.id || '').trim().toLowerCase();
  const versionRaw = String(req.query.version || 'latest').trim();
  const idCheck = validateRegistryId(extIdRaw);
  if (!idCheck.ok || !idCheck.value) {
    return res.status(400).json({ error: 'Invalid extension ID.' });
  }

  const sb = getServiceSupabase();
  const { data: extRow } = await sb
    .from('extensions')
    .select('id, latest_version, status, publisher, is_verified, icon_url, icon_url_large')
    .eq('id', idCheck.value)
    .maybeSingle();

  if (!extRow || extRow.status !== 'active') {
    return res.status(404).json({ error: 'Extension not found.' });
  }

  const targetVersion = versionRaw === 'latest' || !versionRaw ? extRow.latest_version : versionRaw;
  if (!targetVersion) {
    return res.status(404).json({ error: 'No published version found.' });
  }

  const { data: verRow } = await sb
    .from('extension_versions')
    .select('ext_id, version, status, registry_repo, release_tag, sha256, size_bytes, min_app_version, yanked_reason, manifest_nls, published_at')
    .eq('ext_id', extRow.id)
    .eq('version', targetVersion)
    .maybeSingle();

  if (!verRow || (verRow.status !== 'published' && verRow.status !== 'yanked')) {
    return res.status(404).json({ error: `Version ${targetVersion} not available.` });
  }

  const siteUrl = (process.env.SITE_URL || 'https://monostudio-code.vercel.app').replace(/\/+$/, '');
  res.setHeader('Cache-Control', 'public, max-age=60, stale-while-revalidate=120');

  return res.status(200).json({
    id: extRow.id,
    publisher: extRow.publisher,
    isVerified: extRow.is_verified,
    version: verRow.version,
    status: verRow.status,
    yankedReason: verRow.yanked_reason,
    registryRepo: verRow.registry_repo,
    releaseTag: verRow.release_tag,
    sha256: verRow.sha256,
    sizeBytes: verRow.size_bytes,
    minAppVersion: verRow.min_app_version,
    manifestNls: verRow.manifest_nls || {},
    publishedAt: verRow.published_at,
    downloadUrl: `${siteUrl}/api/download/${encodeURIComponent(extRow.id)}/${encodeURIComponent(verRow.version)}`,
    streamDownloadUrl: `${siteUrl}/api/download/${encodeURIComponent(extRow.id)}/${encodeURIComponent(verRow.version)}?stream=1`,
  });
}
