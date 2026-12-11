import type { VercelRequest, VercelResponse } from '@vercel/node';
import {
  applyCors,
  authenticateRequest,
  getClientIp,
  getServiceSupabase,
  hashIpWithDailySalt,
  writeAuditLog,
} from '../_lib/server';

/**
 * POST /api/admin/moderate
 * Server-verified admin/moderation endpoint backed by `public.admins`.
 * Actions: list_reports | verify_publisher | moderate_extension | hide_content | resolve_report
 */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (applyCors(req, res)) return;
  if (req.method !== 'POST' && req.method !== 'GET') {
    return res.status(405).json({ error: 'Method Not Allowed.' });
  }

  const auth = await authenticateRequest(req);
  if (!auth.ok) {
    return res.status(auth.status).json({ error: auth.error });
  }
  const { actor } = auth;
  if (!actor.isAdmin) {
    return res.status(403).json({ error: 'Forbidden: administrator privileges required.' });
  }

  const sb = getServiceSupabase();
  const ipHash = hashIpWithDailySalt(getClientIp(req));

  if (req.method === 'GET') {
    const statusFilter = String(req.query.status || 'open');
    const { data, error } = await sb
      .from('review_reports')
      .select('*')
      .eq('status', statusFilter)
      .order('created_at', { ascending: false })
      .limit(100);
    if (error) return res.status(500).json({ error: error.message });
    return res.status(200).json({ reports: data || [] });
  }

  const body = (req.body || {}) as Record<string, unknown>;
  const action = String(body.action || '').trim();

  if (action === 'verify_publisher') {
    const publisherId = String(body.publisherId || '').trim().toLowerCase();
    const verified = Boolean(body.verified);
    if (!publisherId) return res.status(400).json({ error: 'publisherId is required.' });
    const { error } = await sb.from('publishers').update({ verified }).eq('publisher_id', publisherId);
    if (error) return res.status(500).json({ error: error.message });
    await writeAuditLog(actor.userId, 'admin.verify_publisher', publisherId, { verified }, ipHash);
    return res.status(200).json({ ok: true, publisherId, verified });
  }

  if (action === 'moderate_extension') {
    const extId = String(body.extId || '').trim().toLowerCase();
    const status = String(body.status || '').trim();
    const reason = String(body.reason || '').trim().slice(0, 500);
    if (!extId || !['active', 'hidden', 'removed'].includes(status)) {
      return res.status(400).json({ error: 'Valid extId and status (active|hidden|removed) are required.' });
    }
    const { error } = await sb.from('extensions').update({ status }).eq('id', extId);
    if (error) return res.status(500).json({ error: error.message });
    await writeAuditLog(actor.userId, 'admin.moderate_extension', extId, { status, reason }, ipHash);
    return res.status(200).json({ ok: true, extId, status });
  }

  if (action === 'hide_content') {
    const targetType = String(body.targetType || '').trim();
    const targetId = String(body.targetId || '').trim();
    const hide = Boolean(body.hide);
    const reason = String(body.reason || '').trim().slice(0, 500);
    const table = targetType === 'review' ? 'extension_reviews' : targetType === 'reply' ? 'extension_replies' : null;
    if (!table || !targetId) {
      return res.status(400).json({ error: 'Valid targetType (review|reply) and targetId are required.' });
    }
    const { error } = await sb
      .from(table)
      .update({
        hidden_at: hide ? new Date().toISOString() : null,
        hidden_reason: hide ? reason || 'Hidden by moderator' : null,
      })
      .eq('id', targetId);
    if (error) return res.status(500).json({ error: error.message });
    await writeAuditLog(actor.userId, 'admin.hide_content', targetId, { targetType, hide, reason }, ipHash);
    return res.status(200).json({ ok: true, targetType, targetId, hidden: hide });
  }

  if (action === 'resolve_report') {
    const reportId = String(body.reportId || '').trim();
    const status = String(body.status || '').trim();
    if (!reportId || !['resolved', 'dismissed'].includes(status)) {
      return res.status(400).json({ error: 'Valid reportId and status (resolved|dismissed) are required.' });
    }
    const { error } = await sb
      .from('review_reports')
      .update({ status, resolved_by: actor.userId, resolved_at: new Date().toISOString() })
      .eq('id', reportId);
    if (error) return res.status(500).json({ error: error.message });
    await writeAuditLog(actor.userId, 'admin.resolve_report', reportId, { status }, ipHash);
    return res.status(200).json({ ok: true, reportId, status });
  }

  return res.status(400).json({ error: 'Unknown admin moderation action.' });
}
