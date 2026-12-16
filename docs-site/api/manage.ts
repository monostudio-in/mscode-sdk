import type { VercelRequest, VercelResponse } from '@vercel/node';
import { applyCors } from './_lib/server';
import { handleTokens } from './_handlers/tokens';
import { handleLifecycle } from './_handlers/lifecycle';
import { handleModerate } from './_handlers/moderate';
import { handlePublisherAvailability, handlePublisherProfile } from './_handlers/publishers';

/**
 * Unified Authenticated Management Router (conserves Vercel Hobby 12-function cap).
 * See `api/_README.md` before adding new top-level files inside `api/`.
 *
 * Routed endpoints (via `vercel.json` rewrites):
 *   GET/POST/DELETE /api/tokens                   -> ?route=tokens
 *   POST            /api/extensions/lifecycle     -> ?route=lifecycle
 *   GET/POST        /api/admin/moderate           -> ?route=moderate
 *   GET             /api/publishers/availability  -> ?route=publisher-availability
 *   POST            /api/publishers/profile       -> ?route=publisher-profile
 */
function resolveManageRoute(req: VercelRequest): string {
  const qRoute = Array.isArray(req.query.route) ? req.query.route[0] : req.query.route;
  if (typeof qRoute === 'string' && qRoute.trim()) {
    return qRoute.trim().toLowerCase();
  }
  const pathname = (req.url || '').split('?')[0].replace(/\/+$/, '');
  if (pathname.endsWith('/tokens')) return 'tokens';
  if (pathname.endsWith('/extensions/lifecycle')) return 'lifecycle';
  if (pathname.endsWith('/admin/moderate')) return 'moderate';
  if (pathname.endsWith('/publishers/availability')) return 'publisher-availability';
  if (pathname.endsWith('/publishers/profile')) return 'publisher-profile';
  return '';
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    const route = resolveManageRoute(req);

    if (route === 'tokens') {
      return await handleTokens(req, res);
    }
    if (route === 'lifecycle') {
      return await handleLifecycle(req, res);
    }
    if (route === 'moderate') {
      return await handleModerate(req, res);
    }
    if (route === 'publisher-availability') {
      return await handlePublisherAvailability(req, res);
    }
    if (route === 'publisher-profile') {
      return await handlePublisherProfile(req, res);
    }

    if (applyCors(req, res)) return;
    return res.status(404).json({ error: 'Unknown management API route.' });
  } catch (err: any) {
    console.error('[api/manage] Unhandled error:', err);
    if (!res.headersSent) {
      return res.status(500).json({
        error: err?.message || 'Internal server error in management API.',
      });
    }
  }
}
