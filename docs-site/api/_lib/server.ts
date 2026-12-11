import crypto from 'node:crypto';
import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

let cachedServiceClient: SupabaseClient | null = null;

export function getServiceSupabase(): SupabaseClient {
  if (cachedServiceClient) return cachedServiceClient;
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    throw new Error('Server misconfigured: SUPABASE_URL and SUPABASE_SECRET_KEY are required.');
  }
  if (key.startsWith('sb_publishable_')) {
    throw new Error('Server misconfigured: SUPABASE_SECRET_KEY must be a secret key (sb_secret_*), not a publishable key.');
  }
  cachedServiceClient = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return cachedServiceClient;
}

export function getAllowedOrigins(): string[] {
  const site = (process.env.SITE_URL || 'https://monostudio-code.vercel.app').replace(/\/+$/, '');
  const extras = (process.env.ALLOWED_CORS_ORIGINS || '')
    .split(',')
    .map((s) => s.trim().replace(/\/+$/, ''))
    .filter(Boolean);
  return [
    site,
    'https://monostudio-code.vercel.app',
    'capacitor://localhost',
    'http://localhost',
    'https://localhost',
    'http://localhost:3000',
    'http://localhost:3001',
    ...extras,
  ];
}

export function applyCors(req: VercelRequest, res: VercelResponse, options: { publicRead?: boolean } = {}): boolean {
  const origin = typeof req.headers.origin === 'string' ? req.headers.origin.replace(/\/+$/, '') : '';
  const allowed = getAllowedOrigins();

  if (options.publicRead) {
    res.setHeader('Access-Control-Allow-Origin', origin || '*');
  } else if (origin && (allowed.includes(origin) || origin.endsWith('.run.app') || origin.endsWith('.vercel.app'))) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }

  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'Authorization, Content-Type, X-Mono-Device-Id, X-Mono-App-Version, X-Mono-Timestamp, X-Mono-Upload-Id, X-Mono-Nonce, X-Mono-Signature',
  );
  res.setHeader(
    'Access-Control-Expose-Headers',
    'X-Mono-Sha256, X-Mono-Size-Bytes, X-Mono-Version, Content-Length, Content-Type',
  );

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return true;
  }
  return false;
}

export function sha256Hex(data: string | Buffer): string {
  return crypto.createHash('sha256').update(data).digest('hex');
}

export function getClientIp(req: VercelRequest): string {
  const fwd = req.headers['x-forwarded-for'];
  const raw = Array.isArray(fwd) ? fwd[0] : typeof fwd === 'string' ? fwd.split(',')[0] : '';
  return (raw || req.socket?.remoteAddress || '0.0.0.0').trim();
}

/**
 * Hashes client IP with a server secret + UTC daily-rotating salt so raw IPs are never stored.
 */
export function hashIpWithDailySalt(ip: string, dateOverride?: string): string {
  const day = dateOverride || new Date().toISOString().slice(0, 10);
  const baseSalt = process.env.DOWNLOAD_HASH_SALT || process.env.WEBHOOK_HMAC_SECRET || 'mono-default-salt';
  return sha256Hex(`${baseSalt}:${day}:${ip}`);
}

export function computeDeviceDownloadHash(deviceId: string | undefined, ip: string, dateOverride?: string): string {
  const day = dateOverride || new Date().toISOString().slice(0, 10);
  const baseSalt = process.env.DOWNLOAD_HASH_SALT || process.env.WEBHOOK_HMAC_SECRET || 'mono-default-salt';
  const cleanDevice = String(deviceId || '').trim().slice(0, 128);
  return sha256Hex(`${baseSalt}:${day}:${cleanDevice || 'anon'}:${ip}`);
}

export interface AuthenticatedActor {
  userId: string;
  authMethod: 'jwt' | 'pat';
  tokenId?: string;
  scopes: string[];
  publisher?: {
    id: string;
    publisher_id: string;
    display_name: string;
    verified: boolean;
  } | null;
  isAdmin: boolean;
}

export async function authenticateRequest(
  req: VercelRequest,
  requiredScope?: 'publish' | 'read',
): Promise<{ ok: true; actor: AuthenticatedActor } | { ok: false; status: number; error: string }> {
  const authHeader = typeof req.headers.authorization === 'string' ? req.headers.authorization.trim() : '';
  const match = /^Bearer\s+(.+)$/i.exec(authHeader);
  if (!match) {
    return { ok: false, status: 401, error: 'Missing Authorization Bearer token.' };
  }

  const token = match[1].trim();
  const sb = getServiceSupabase();

  let userId = '';
  let authMethod: 'jwt' | 'pat' = 'jwt';
  let tokenId: string | undefined;
  let scopes: string[] = ['publish', 'read'];

  if (token.startsWith('msce_live_')) {
    authMethod = 'pat';
    const tokenHash = sha256Hex(token);
    const { data: patRow, error: patErr } = await sb
      .from('publisher_tokens')
      .select('id, user_id, scopes, expires_at, revoked_at')
      .eq('token_hash', tokenHash)
      .maybeSingle();

    if (patErr || !patRow) {
      return { ok: false, status: 401, error: 'Invalid publisher token.' };
    }
    if (patRow.revoked_at) {
      return { ok: false, status: 401, error: 'Publisher token has been revoked.' };
    }
    if (patRow.expires_at && new Date(patRow.expires_at).getTime() <= Date.now()) {
      return { ok: false, status: 401, error: 'Publisher token has expired. Generate a new token in Publisher Settings.' };
    }

    scopes = Array.isArray(patRow.scopes) ? patRow.scopes : [];
    if (requiredScope && !scopes.includes(requiredScope)) {
      return { ok: false, status: 403, error: `Token lacks required "${requiredScope}" scope.` };
    }

    userId = patRow.user_id;
    tokenId = patRow.id;

    // Best-effort update of last_used_at
    await sb.from('publisher_tokens').update({ last_used_at: new Date().toISOString() }).eq('id', patRow.id);
  } else {
    const { data: userData, error: userErr } = await sb.auth.getUser(token);
    if (userErr || !userData?.user) {
      return { ok: false, status: 401, error: 'Invalid or expired session token.' };
    }
    userId = userData.user.id;
  }

  const [{ data: pubRow }, { data: adminRow }] = await Promise.all([
    sb.from('publishers').select('id, publisher_id, display_name, verified').eq('user_id', userId).maybeSingle(),
    sb.from('admins').select('user_id, role').eq('user_id', userId).maybeSingle(),
  ]);

  return {
    ok: true,
    actor: {
      userId,
      authMethod,
      tokenId,
      scopes,
      publisher: pubRow || null,
      isAdmin: Boolean(adminRow),
    },
  };
}

export async function enforceRateLimit(
  bucketKey: string,
  windowSeconds: number,
  maxHits: number,
): Promise<boolean> {
  const sb = getServiceSupabase();
  const { data, error } = await sb.rpc('check_rate_limit', {
    p_bucket_key: bucketKey,
    p_window_seconds: windowSeconds,
    p_max_hits: maxHits,
  });
  if (error) {
    console.warn('[RateLimit] RPC error (fail-open for read stability):', error.message);
    return true;
  }
  return Boolean(data);
}

export async function writeAuditLog(
  actorId: string | null,
  action: string,
  target: string,
  meta: Record<string, unknown> = {},
  ipHash?: string,
): Promise<void> {
  try {
    const sb = getServiceSupabase();
    await sb.from('audit_log').insert({
      actor_id: actorId,
      action,
      target,
      meta,
      ip_hash: ipHash || null,
    });
  } catch (err) {
    console.error('[AuditLog] Failed to write audit entry:', err);
  }
}

export { buildHmacSignature, verifyHmacCallbackSignature } from './hmac';

export async function dispatchRegistryWorkflow(
  eventType: 'publish-extension' | 'yank-extension' | 'unyank-extension' | 'delete-extension' | 'reconcile-registry',
  clientPayload: Record<string, unknown>,
  registryRepoOverride?: string,
): Promise<{ ok: boolean; error?: string }> {
  const token = process.env.GH_DISPATCH_TOKEN;
  const repo = registryRepoOverride || process.env.REGISTRY_REPO || 'monostudio-in/extension-registry';
  if (!token) {
    return { ok: false, error: 'GH_DISPATCH_TOKEN is not configured on the server.' };
  }

  const res = await fetch(`https://api.github.com/repos/${repo}/dispatches`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'Content-Type': 'application/json',
      'User-Agent': 'MonoStudio-Marketplace-Gateway/2.0',
    },
    body: JSON.stringify({
      event_type: eventType,
      client_payload: clientPayload,
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    await sendOpsAlert(
      `GitHub dispatch failed (${eventType})`,
      `Repo: ${repo} | Status: ${res.status} | Detail: ${errText.slice(0, 300)}`,
    );
    return { ok: false, error: `GitHub Actions dispatch failed (HTTP ${res.status}).` };
  }
  return { ok: true };
}

export async function sendOpsAlert(title: string, details: string): Promise<void> {
  const webhook = process.env.ALERT_WEBHOOK_URL;
  if (!webhook) return;
  try {
    const parsed = new URL(webhook);
    if (parsed.protocol !== 'https:') return;
    const content = `**[Mono Studio Marketplace Alert]** ${title}\n${details}`;
    await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        content, // Discord
        text: content, // Slack / generic
      }),
    });
  } catch (err) {
    console.error('[OpsAlert] Failed to send alert:', err);
  }
}

export function isTrustedReleaseAssetUrl(urlStr: string): boolean {
  try {
    const u = new URL(urlStr);
    if (u.protocol !== 'https:') return false;
    const host = u.hostname.toLowerCase();
    if (host === 'github.com') {
      return /^\/monostudio-in\/extension-registry[^/]*\/releases\/download\/.+/i.test(u.pathname);
    }
    if (host === 'objects.githubusercontent.com' || host === 'release-assets.githubusercontent.com') {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}
