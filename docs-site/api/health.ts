import type { VercelRequest, VercelResponse } from '@vercel/node';
import { applyCors, getServiceSupabase } from './_lib/server';

/**
 * GET /api/health
 * Lightweight DB & configuration check. Also acts as a gentle keep-alive when monitored
 * by an external uptime service (prevents Supabase free-plan 7-day inactivity pause).
 */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (applyCors(req, res, { publicRead: true })) return;
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method Not Allowed.' });
  }

  const startedAt = Date.now();
  try {
    const sb = getServiceSupabase();
    const { count, error } = await sb
      .from('extensions')
      .select('id', { count: 'exact', head: true })
      .eq('status', 'active');

    if (error) {
      return res.status(503).json({
        ok: false,
        database: 'error',
        error: error.message,
        latencyMs: Date.now() - startedAt,
      });
    }

    return res.status(200).json({
      ok: true,
      database: 'connected',
      activeExtensions: count ?? 0,
      nodeVersion: process.version,
      configured: {
        dispatchToken: Boolean(process.env.GH_DISPATCH_TOKEN),
        hmacSecret: Boolean(process.env.WEBHOOK_HMAC_SECRET),
        alertWebhook: Boolean(process.env.ALERT_WEBHOOK_URL),
      },
      latencyMs: Date.now() - startedAt,
      timestamp: new Date().toISOString(),
    });
  } catch (err: any) {
    return res.status(503).json({
      ok: false,
      error: err?.message || 'Health check failed.',
      latencyMs: Date.now() - startedAt,
    });
  }
}
