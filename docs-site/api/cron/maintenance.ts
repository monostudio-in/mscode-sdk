import type { VercelRequest, VercelResponse } from '@vercel/node';
import {
  dispatchRegistryWorkflow,
  getServiceSupabase,
  sendOpsAlert,
  writeAuditLog,
} from '../_lib/server';

/**
 * GET /api/cron/maintenance
 * Triggered daily by Vercel Cron (protected by Authorization: Bearer <CRON_SECRET>).
 * Prevents silent drift from GitHub's 60-day scheduled workflow disable on public repos:
 *   1. Marks uploads stuck in `processing` > 15 minutes as `failed` + alerts solo maintainer
 *   2. Rolls up `download_events` into `extensions.downloads_total`
 *   3. Dispatches `reconcile-registry` to `monostudio-in/extension-registry`
 *   4. Exports non-reconstructible community tables (reviews, replies, reports, publishers, admins)
 *      to private Supabase Storage bucket `incoming/backups/snapshot-YYYY-MM-DD.json`
 */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  const cronSecret = process.env.CRON_SECRET;
  const authHeader = typeof req.headers.authorization === 'string' ? req.headers.authorization.trim() : '';
  if (!cronSecret || authHeader !== `Bearer ${cronSecret}`) {
    return res.status(401).json({ error: 'Unauthorized cron invocation.' });
  }

  const sb = getServiceSupabase();
  const report: Record<string, unknown> = { ranAt: new Date().toISOString() };

  // 1. Sweep stuck `processing` versions (> 15 min)
  const cutoffIso = new Date(Date.now() - 15 * 60 * 1000).toISOString();
  const { data: stuckRows } = await sb
    .from('extension_versions')
    .select('id, ext_id, version, upload_id, incoming_object_path')
    .eq('status', 'processing')
    .lt('created_at', cutoffIso);

  if (stuckRows && stuckRows.length > 0) {
    for (const row of stuckRows) {
      await sb
        .from('extension_versions')
        .update({
          status: 'failed',
          rejection_reason: 'Publish pipeline timed out after 15 minutes without callback.',
          updated_at: new Date().toISOString(),
        })
        .eq('id', row.id);
      if (row.incoming_object_path) {
        await sb.storage.from('incoming').remove([row.incoming_object_path]).catch(() => {});
      }
      await writeAuditLog(null, 'publish.timeout', `${row.ext_id}@${row.version}`, { uploadId: row.upload_id });
    }
    await sendOpsAlert(
      `${stuckRows.length} publish job(s) timed out`,
      stuckRows.map((r) => `${r.ext_id}@${r.version} (${r.upload_id})`).join(', '),
    );
  }
  report.timedOutJobs = stuckRows?.length ?? 0;

  // 2. Rollup download_events
  const { error: rollupErr } = await sb.rpc('rollup_download_events');
  report.downloadRollup = rollupErr ? `error: ${rollupErr.message}` : 'ok';

  // 3. Export non-reconstructible tables (reviews, replies, reports, publishers, admins)
  try {
    const [reviews, replies, reports, publishers, admins] = await Promise.all([
      sb.from('extension_reviews').select('*'),
      sb.from('extension_replies').select('*'),
      sb.from('review_reports').select('*'),
      sb.from('publishers').select('*'),
      sb.from('admins').select('*'),
    ]);

    const snapshot = {
      exportedAt: new Date().toISOString(),
      reviews: reviews.data || [],
      replies: replies.data || [],
      reports: reports.data || [],
      publishers: publishers.data || [],
      admins: admins.data || [],
    };
    const dayKey = new Date().toISOString().slice(0, 10);
    const backupPath = `backups/community-snapshot-${dayKey}.json`;
    const buf = Buffer.from(JSON.stringify(snapshot), 'utf8');
    const { error: upErr } = await sb.storage
      .from('incoming')
      .upload(backupPath, buf, { contentType: 'application/octet-stream', upsert: true });
    report.communityBackup = upErr ? `skipped (${upErr.message})` : backupPath;
  } catch (err: any) {
    report.communityBackup = `error: ${err?.message || 'unknown'}`;
  }

  // 4. Dispatch GitHub reconcile workflow (keeps nightly drift check active forever)
  const { data: publishedVersions } = await sb
    .from('extension_versions')
    .select('ext_id, version, release_tag, sha256, status')
    .in('status', ['published', 'yanked'])
    .limit(500);

  const dispatchRes = await dispatchRegistryWorkflow('reconcile-registry', {
    expected_tags: (publishedVersions || []).map((v) => ({
      ext_id: v.ext_id,
      version: v.version,
      release_tag: v.release_tag,
      status: v.status,
    })),
  });
  report.reconcileDispatch = dispatchRes.ok ? 'dispatched' : dispatchRes.error;

  return res.status(200).json({ ok: true, report });
}
