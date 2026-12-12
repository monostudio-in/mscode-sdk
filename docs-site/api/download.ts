import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import type { VercelRequest, VercelResponse } from '@vercel/node';
import {
  applyCors,
  computeDeviceDownloadHash,
  enforceRateLimit,
  getClientIp,
  getServiceSupabase,
  hashIpWithDailySalt,
  isTrustedReleaseAssetUrl,
} from './_lib/server';
import { MAX_UPLOAD_BYTES, compareSemver, validateRegistryId } from './_lib/validation';

/**
 * GET /api/download/:id/:version  (rewritten to /api/download?id=:id&version=:version)
 *
 * - Enforces active extension + published (not yanked/removed) version
 * - Enforces optional `appVersion` >= `min_app_version`
 * - Deduplicates daily download count via hashed deviceId + IP + daily-rotating salt
 * - Default mode (Android Capacitor native HTTP & browser links): 302 redirect to Release asset
 * - Web CORS streaming mode (`?stream=1`): Streams strictly allowlisted GitHub Release asset with CORS headers
 */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (applyCors(req, res, { publicRead: true })) return;
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return res.status(405).json({ error: 'Method Not Allowed.' });
  }

  const extIdRaw = String(req.query.id || '').trim().toLowerCase();
  const versionRaw = String(req.query.version || 'latest').trim();
  const appVersion = String(req.query.appVersion || req.headers['x-mono-app-version'] || '').trim();
  const deviceId = String(req.query.deviceId || req.headers['x-mono-device-id'] || '').trim();
  const streamMode = req.query.stream === '1' || req.query.stream === 'true';

  const idCheck = validateRegistryId(extIdRaw);
  if (!idCheck.ok || !idCheck.value) {
    return res.status(400).json({ error: 'Invalid extension ID.' });
  }

  const ip = getClientIp(req);
  const ipHash = hashIpWithDailySalt(ip);
  const allowed = await enforceRateLimit(`download:${ipHash}`, 60, 60);
  if (!allowed) {
    return res.status(429).json({ error: 'Download rate limit exceeded. Please retry shortly.' });
  }

  const sb = getServiceSupabase();
  const { data: extRow, error: extErr } = await sb
    .from('extensions')
    .select('id, latest_version, status')
    .eq('id', idCheck.value)
    .maybeSingle();

  if (extErr || !extRow || extRow.status !== 'active') {
    return res.status(404).json({ error: 'Extension not found or has been removed.' });
  }

  const targetVersion = versionRaw === 'latest' || !versionRaw ? extRow.latest_version : versionRaw;
  if (!targetVersion) {
    return res.status(404).json({ error: 'No published version is available for this extension.' });
  }

  const { data: verRow, error: verErr } = await sb
    .from('extension_versions')
    .select('ext_id, version, status, file_url, sha256, size_bytes, min_app_version, yanked_reason')
    .eq('ext_id', extRow.id)
    .eq('version', targetVersion)
    .maybeSingle();

  if (verErr || !verRow) {
    return res.status(404).json({ error: `Version ${targetVersion} not found.` });
  }

  if (verRow.status === 'yanked') {
    return res.status(410).json({
      error: 'VERSION_YANKED',
      message: verRow.yanked_reason
        ? `Version ${verRow.version} was yanked: ${verRow.yanked_reason}`
        : `Version ${verRow.version} has been yanked and is no longer available for installation.`,
    });
  }

  if (verRow.status !== 'published' || !verRow.file_url) {
    return res.status(404).json({ error: `Version ${verRow.version} is not available for download.` });
  }

  if (appVersion && verRow.min_app_version && compareSemver(appVersion, verRow.min_app_version) < 0) {
    return res.status(426).json({
      error: 'APP_VERSION_INCOMPATIBLE',
      message: `This extension requires Mono Studio >= ${verRow.min_app_version} (current: ${appVersion}).`,
      minAppVersion: verRow.min_app_version,
    });
  }

  if (!isTrustedReleaseAssetUrl(verRow.file_url)) {
    return res.status(502).json({ error: 'Extension package URL failed trusted host verification.' });
  }

  // Record daily deduplicated download event on GET (skip HEAD probes)
  if (req.method === 'GET') {
    const deviceHash = computeDeviceDownloadHash(deviceId, ip);
    try {
      await sb.rpc('record_download_event', {
        p_ext_id: verRow.ext_id,
        p_version: verRow.version,
        p_device_hash: deviceHash,
      });
    } catch {
      // Best-effort download counter; never block package download
    }
  }

  if (verRow.sha256) res.setHeader('X-Mono-Sha256', verRow.sha256);
  if (verRow.size_bytes) res.setHeader('X-Mono-Size-Bytes', String(verRow.size_bytes));
  res.setHeader('X-Mono-Version', verRow.version);

  if (!streamMode) {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Location', verRow.file_url);
    return res.status(302).end();
  }

  // Web build CORS streaming relay (strictly allowlisted, size-capped, zero memory buffering)
  try {
    const upstream = await fetch(verRow.file_url, {
      redirect: 'follow',
      headers: { 'User-Agent': 'MonoStudio-Marketplace-Gateway/2.0' },
    });
    if (!upstream.ok || !upstream.body) {
      return res.status(502).json({ error: `Upstream release asset error (HTTP ${upstream.status}).` });
    }
    if (!isTrustedReleaseAssetUrl(upstream.url)) {
      return res.status(502).json({ error: 'Upstream redirect landed on an untrusted host.' });
    }

    const contentLength = Number(upstream.headers.get('content-length') || verRow.size_bytes || 0);
    if (contentLength > MAX_UPLOAD_BYTES) {
      return res.status(413).json({ error: 'Package exceeds streaming proxy size cap.' });
    }

    res.setHeader('Content-Type', 'application/octet-stream');
    if (contentLength > 0) res.setHeader('Content-Length', String(contentLength));
    res.setHeader('Content-Disposition', `attachment; filename="${verRow.ext_id}-${verRow.version}.msxt"`);
    res.setHeader('Cache-Control', 'public, max-age=3600, immutable');

    if (req.method === 'HEAD') {
      return res.status(200).end();
    }

    const nodeStream = Readable.fromWeb(upstream.body as any);
    await pipeline(nodeStream, res);
  } catch (err: any) {
    if (!res.headersSent) {
      return res.status(502).json({ error: `Streaming download failed: ${err?.message || 'upstream error'}` });
    }
    res.end();
  }
}
