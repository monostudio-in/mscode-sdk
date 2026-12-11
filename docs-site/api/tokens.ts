import crypto from 'node:crypto';
import type { VercelRequest, VercelResponse } from '@vercel/node';
import {
  applyCors,
  authenticateRequest,
  enforceRateLimit,
  getClientIp,
  getServiceSupabase,
  hashIpWithDailySalt,
  sha256Hex,
  writeAuditLog,
} from './_lib/server';

const ALLOWED_SCOPES = new Set(['publish', 'read']);

/**
 * /api/tokens — Server-side Publisher PAT management (JWT session required).
 * Raw tokens are generated strictly on the server, returned ONCE, and stored only as SHA-256 hashes.
 */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (applyCors(req, res)) return;

  const auth = await authenticateRequest(req);
  if (!auth.ok) {
    return res.status(auth.status).json({ error: auth.error });
  }
  const { actor } = auth;
  // Require interactive browser JWT session for minting/revoking tokens
  if (actor.authMethod !== 'jwt') {
    return res.status(403).json({ error: 'Publisher tokens must be managed from a signed-in browser session.' });
  }

  const sb = getServiceSupabase();
  const ipHash = hashIpWithDailySalt(getClientIp(req));

  if (req.method === 'GET') {
    const { data, error } = await sb
      .from('publisher_tokens')
      .select('id, name, prefix, scopes, expires_at, last_used_at, revoked_at, created_at')
      .eq('user_id', actor.userId)
      .order('created_at', { ascending: false });

    if (error) return res.status(500).json({ error: error.message });
    return res.status(200).json({ tokens: data || [] });
  }

  if (req.method === 'POST') {
    const okRate = await enforceRateLimit(`token_create:${actor.userId}`, 3600, 10);
    if (!okRate) {
      return res.status(429).json({ error: 'Token creation rate limit exceeded (max 10/hour).' });
    }

    const body = (req.body || {}) as Record<string, unknown>;
    const name = String(body.name || body.label || '').trim().slice(0, 80);
    if (!name) {
      return res.status(400).json({ error: 'Token name is required.' });
    }

    const rawScopes = Array.isArray(body.scopes)
      ? body.scopes.map((s) => String(s).trim().toLowerCase())
      : [String(body.scope || 'publish').trim().toLowerCase()];
    const scopes = Array.from(new Set(rawScopes.filter((s) => ALLOWED_SCOPES.has(s))));
    if (scopes.length === 0) {
      return res.status(400).json({ error: 'At least one valid scope ("publish" or "read") is required.' });
    }

    let expiresAt: string | null = null;
    const expiryDays = body.expiryDays === 'never' || body.expiryDays === null ? null : Number(body.expiryDays ?? 90);
    if (expiryDays !== null) {
      if (!Number.isFinite(expiryDays) || expiryDays < 1 || expiryDays > 365) {
        return res.status(400).json({ error: 'expiryDays must be between 1 and 365, or "never".' });
      }
      expiresAt = new Date(Date.now() + expiryDays * 86400_000).toISOString();
    }

    const rawToken = `msce_live_${crypto.randomBytes(24).toString('hex')}`;
    const prefix = rawToken.slice(0, 16);
    const tokenHash = sha256Hex(rawToken);

    const { data: inserted, error: insErr } = await sb
      .from('publisher_tokens')
      .insert({
        user_id: actor.userId,
        name,
        prefix,
        token_hash: tokenHash,
        scopes,
        expires_at: expiresAt,
      })
      .select('id, name, prefix, scopes, expires_at, last_used_at, revoked_at, created_at')
      .single();

    if (insErr) return res.status(500).json({ error: insErr.message });

    await writeAuditLog(actor.userId, 'token.created', inserted.id, { name, scopes, expiresAt }, ipHash);

    return res.status(201).json({
      token: rawToken, // Shown ONCE — never stored in plaintext
      record: inserted,
    });
  }

  if (req.method === 'DELETE') {
    const tokenId = String(req.query.id || (req.body as Record<string, unknown>)?.id || '').trim();
    if (!tokenId) return res.status(400).json({ error: 'Token id is required.' });

    const { error: revErr } = await sb
      .from('publisher_tokens')
      .update({ revoked_at: new Date().toISOString() })
      .eq('id', tokenId)
      .eq('user_id', actor.userId)
      .is('revoked_at', null);

    if (revErr) return res.status(500).json({ error: revErr.message });

    await writeAuditLog(actor.userId, 'token.revoked', tokenId, {}, ipHash);
    return res.status(200).json({ ok: true, id: tokenId });
  }

  return res.status(405).json({ error: 'Method Not Allowed.' });
}
