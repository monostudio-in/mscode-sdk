import type { VercelRequest, VercelResponse } from '@vercel/node';
import {
  applyCors,
  authenticateRequest,
  dispatchRegistryWorkflow,
  getClientIp,
  getServiceSupabase,
  hashIpWithDailySalt,
  writeAuditLog,
} from '../_lib/server';
import { validateRegistryId, validateSemver } from '../_lib/validation';

/**
 * POST /api/extensions/lifecycle (routed via api/manage.ts)
 * Handles publisher & admin lifecycle operations with Supabase + GitHub Releases sync:
 *   - yank | unyank | delete
 */
export async function handleLifecycle(req: VercelRequest, res: VercelResponse) {
  if (applyCors(req, res)) return;
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed. Use POST.' });
  }

  const auth = await authenticateRequest(req, 'publish');
  if (!auth.ok) {
    return res.status(auth.status).json({ error: auth.error });
  }
  const { actor } = auth;
  const body = (req.body || {}) as Record<string, unknown>;
  const action = String(body.action || '').trim().toLowerCase();
  const extIdRaw = String(body.extId || body.id || '').trim().toLowerCase();
  const versionRaw = String(body.version || '').trim();
  const reason = String(body.reason || '').trim().slice(0, 500);

  const idCheck = validateRegistryId(extIdRaw);
  if (!idCheck.ok || !idCheck.value) {
    return res.status(400).json({ error: idCheck.error });
  }
  const extId = idCheck.value;

  const sb = getServiceSupabase();
  const { data: extRow } = await sb
    .from('extensions')
    .select('id, owner_id, latest_version, status')
    .eq('id', extId)
    .maybeSingle();

  if (!extRow) {
    return res.status(404).json({ error: 'Extension not found.' });
  }
  if (extRow.owner_id !== actor.userId && !actor.isAdmin) {
    return res.status(403).json({ error: 'Forbidden: you do not own this extension.' });
  }

  const ipHash = hashIpWithDailySalt(getClientIp(req));

  if (action === 'yank' || action === 'unyank') {
    const verCheck = validateSemver(versionRaw);
    if (!verCheck.ok || !verCheck.value) {
      return res.status(400).json({ error: verCheck.error });
    }
    const version = verCheck.value;

    const { data: verRow } = await sb
      .from('extension_versions')
      .select('id, version, status, registry_repo, release_tag')
      .eq('ext_id', extId)
      .eq('version', version)
      .maybeSingle();

    if (!verRow) {
      return res.status(404).json({ error: `Version ${version} not found.` });
    }

    const nextStatus = action === 'yank' ? 'yanked' : 'published';
    const { error: updErr } = await sb
      .from('extension_versions')
      .update({
        status: nextStatus,
        yanked_reason: action === 'yank' ? reason || 'Yanked by publisher.' : null,
        updated_at: new Date().toISOString(),
      })
      .eq('id', verRow.id);

    if (updErr) return res.status(500).json({ error: updErr.message });

    const { data: latestPublished } = await sb
      .from('extension_versions')
      .select('version')
      .eq('ext_id', extId)
      .eq('status', 'published')
      .order('published_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    await sb
      .from('extensions')
      .update({
        latest_version: latestPublished?.version || null,
        status: latestPublished?.version ? 'active' : 'hidden',
        updated_at: new Date().toISOString(),
      })
      .eq('id', extId);

    await dispatchRegistryWorkflow(
      action === 'yank' ? 'yank-extension' : 'unyank-extension',
      {
        ext_id: extId,
        version,
        release_tag: verRow.release_tag || `${extId}@${version}`,
        reason: reason || 'Yanked by publisher.',
      },
      verRow.registry_repo,
    );

    await writeAuditLog(actor.userId, `extension.${action}`, `${extId}@${version}`, { reason }, ipHash);
    return res.status(200).json({ ok: true, action, extId, version, status: nextStatus });
  }

  if (action === 'delete') {
    const { data: allVersions } = await sb
      .from('extension_versions')
      .select('version, registry_repo, release_tag')
      .eq('ext_id', extId);

    const nowIso = new Date().toISOString();
    await sb
      .from('extensions')
      .update({ status: 'removed', latest_version: null, updated_at: nowIso })
      .eq('id', extId);

    await sb
      .from('extension_versions')
      .update({
        status: 'yanked',
        yanked_reason: reason || 'Extension removed by publisher.',
        updated_at: nowIso,
      })
      .eq('ext_id', extId)
      .in('status', ['published', 'pending_review', 'processing']);

    const byRepo = new Map<string, string[]>();
    for (const v of allVersions || []) {
      const repo = v.registry_repo || process.env.REGISTRY_REPO || 'monostudio-in/extension-registry';
      const list = byRepo.get(repo) || [];
      if (v.release_tag) list.push(v.release_tag);
      byRepo.set(repo, list);
    }

    for (const [repo, tags] of byRepo.entries()) {
      await dispatchRegistryWorkflow(
        'delete-extension',
        { ext_id: extId, release_tags: tags, reason: reason || 'Removed by publisher.' },
        repo,
      );
    }

    await writeAuditLog(
      actor.userId,
      'extension.delete',
      extId,
      { reason, releaseTagsRemoved: (allVersions || []).map((v) => v.release_tag).filter(Boolean) },
      ipHash,
    );

    return res.status(200).json({ ok: true, action: 'delete', extId, status: 'removed' });
  }

  if (action === 'cancel') {
    const verCheck = validateSemver(versionRaw);
    if (!verCheck.ok || !verCheck.value) {
      return res.status(400).json({ error: verCheck.error });
    }
    const version = verCheck.value;

    const { data: verRow } = await sb
      .from('extension_versions')
      .select('id, version, status, incoming_object_path')
      .eq('ext_id', extId)
      .eq('version', version)
      .maybeSingle();

    if (!verRow) {
      return res.status(404).json({ error: `Version ${version} not found.` });
    }
    if (verRow.status !== 'processing') {
      return res.status(409).json({ error: `Only processing versions can be cancelled (current status: ${verRow.status}).` });
    }

    const { error: updErr } = await sb
      .from('extension_versions')
      .update({
        status: 'failed',
        rejection_reason: reason || 'Cancelled by publisher.',
        updated_at: new Date().toISOString(),
      })
      .eq('id', verRow.id);

    if (updErr) return res.status(500).json({ error: updErr.message });

    if (verRow.incoming_object_path) {
      await sb.storage.from('incoming').remove([verRow.incoming_object_path]).catch(() => {});
    }

    await writeAuditLog(actor.userId, 'extension.cancel_processing', `${extId}@${version}`, { reason }, ipHash);
    return res.status(200).json({ ok: true, action: 'cancel', extId, version, status: 'failed' });
  }

  return res.status(400).json({ error: 'Unsupported action. Use "yank", "unyank", "cancel", or "delete".' });
}
