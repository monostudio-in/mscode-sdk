import type { VercelRequest, VercelResponse } from '@vercel/node';
import { applyCors } from './_lib/server';
import { handlePublishInit } from './_handlers/publishInit';
import { handlePublishFinalize } from './_handlers/publishFinalize';
import { handlePublishStatus } from './_handlers/publishStatus';

/**
 * Unified Publish Pipeline & Legacy-410 Router (conserves Vercel Hobby 12-function cap).
 * See `api/_README.md` before adding new top-level files inside `api/`.
 *
 * Routed endpoints (via `vercel.json` rewrites):
 *   POST /api/publish/init             -> ?route=init
 *   POST /api/publish/finalize         -> ?route=finalize
 *   GET  /api/publish/status           -> ?route=status
 *   GET  /api/publish/status/:uploadId -> ?route=status&uploadId=:uploadId
 *   ANY  /api/upload                   -> ?route=legacy-upload (410 Gone)
 *   ANY  /api/publish                  -> 410 Gone (retired v1 publish)
 *
 * Note: `POST /api/publish/callback` remains a dedicated function at `api/publish/callback.ts`
 * because HMAC-SHA256 verification requires `bodyParser: false` raw body streaming.
 */
function resolvePublishRoute(req: VercelRequest): string {
  const qRoute = Array.isArray(req.query.route) ? req.query.route[0] : req.query.route;
  if (typeof qRoute === 'string' && qRoute.trim()) {
    return qRoute.trim().toLowerCase();
  }
  const pathname = (req.url || '').split('?')[0].replace(/\/+$/, '');
  if (pathname.endsWith('/publish/init')) return 'init';
  if (pathname.endsWith('/publish/finalize')) return 'finalize';
  if (pathname.includes('/publish/status')) return 'status';
  if (pathname.endsWith('/upload')) return 'legacy-upload';
  return 'legacy-publish';
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    const route = resolvePublishRoute(req);

    if (route === 'init') {
      return await handlePublishInit(req, res);
    }
    if (route === 'finalize') {
      return await handlePublishFinalize(req, res);
    }
    if (route === 'status') {
      return await handlePublishStatus(req, res);
    }

    if (applyCors(req, res, { publicRead: true })) return;

    if (route === 'legacy-upload') {
      return res.status(410).json({
        error: 'LEGACY_UPLOAD_API_RETIRED',
        message:
          'Direct uploads via /api/upload have been retired in favor of signed uploads. Upgrade to @monostudio/msce >= 2.0.0 (`npm i -g @monostudio/msce`) or use the updated Publisher Portal.',
        minCliVersion: '2.0.0',
        docsUrl: 'https://monostudio-code.vercel.app/docs/build/build-package-publish',
      });
    }

    return res.status(410).json({
      error: 'LEGACY_PUBLISH_API_RETIRED',
      message:
        'This publish endpoint has been retired. Upgrade to @monostudio/msce >= 2.0.0 (`npm i -g @monostudio/msce`), regenerate your Publisher API token in Publisher Settings, and publish via `msce publish` or the web Publisher Portal.',
      minCliVersion: '2.0.0',
      docsUrl: 'https://monostudio-code.vercel.app/docs/build/build-package-publish',
    });
  } catch (err: any) {
    console.error('[api/publish] Unhandled error:', err);
    if (!res.headersSent) {
      return res.status(500).json({
        error: err?.message || 'Internal server error during extension publish.',
      });
    }
  }
}
