import type { VercelRequest, VercelResponse } from '@vercel/node';
import {
  applyCors,
  authenticateRequest,
  enforceRateLimit,
  getClientIp,
  getServiceSupabase,
  hashIpWithDailySalt,
  writeAuditLog,
} from '../_lib/server';
import {
  checkBrandRestriction,
  validatePublisherDisplayName,
  validatePublisherId,
  type ValidationErrorCode,
} from '../_lib/validation';

interface FieldAvailability {
  checked: boolean;
  valid: boolean;
  available: boolean;
  code?: ValidationErrorCode;
  reason?: string;
}

function escapeIlikeLiteral(value: string): string {
  return value.replace(/[\\%_]/g, '\\$&');
}

async function resolveOptionalAuthUser(req: VercelRequest): Promise<{
  userId?: string;
  isAdmin: boolean;
  verified: boolean;
}> {
  const authHeader = typeof req.headers.authorization === 'string' ? req.headers.authorization.trim() : '';
  if (!authHeader) return { isAdmin: false, verified: false };
  const auth = await authenticateRequest(req);
  if (!auth.ok) return { isAdmin: false, verified: false };
  return {
    userId: auth.actor.userId,
    isAdmin: auth.actor.isAdmin,
    verified: Boolean(auth.actor.publisher?.verified),
  };
}

function resolveCountryFromHeaders(req: VercelRequest): { code: string; name: string } | null {
  const headerKeys = [
    'x-vercel-ip-country',
    'cf-ipcountry',
    'cloudfront-viewer-country',
    'x-country-code',
  ];
  for (const key of headerKeys) {
    const raw = req.headers[key];
    const code = (Array.isArray(raw) ? raw[0] : raw || '').trim().toUpperCase();
    if (/^[A-Z]{2}$/.test(code) && code !== 'XX' && code !== 'T1') {
      try {
        const display = new Intl.DisplayNames(['en'], { type: 'region' });
        const name = display.of(code);
        if (name && name !== code) {
          return { code, name };
        }
      } catch {
        // Ignore Intl errors on older runtimes
      }
      return { code, name: code };
    }
  }
  return null;
}

/**
 * GET /api/publishers/availability?handle=...&displayName=...&detectCountry=1
 * Validates format, Mono Studio / reserved namespace rules, and checks live uniqueness
 * in `publishers` without leaking any private user emails or account metadata.
 */
export async function handlePublisherAvailability(req: VercelRequest, res: VercelResponse) {
  if (applyCors(req, res)) return;
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method Not Allowed. Use GET.' });
  }

  const ipHash = hashIpWithDailySalt(getClientIp(req));
  const okRate = await enforceRateLimit(`pub_avail:${ipHash}`, 60, 120);
  if (!okRate) {
    return res.status(429).json({ error: 'Too many availability checks. Wait a moment and retry.' });
  }

  const rawHandle = Array.isArray(req.query.handle) ? req.query.handle[0] : req.query.handle;
  const rawDisplayName = Array.isArray(req.query.displayName)
    ? req.query.displayName[0]
    : req.query.displayName;
  const wantCountry = req.query.detectCountry === '1' || req.query.detectCountry === 'true';
  const detectedCountry = wantCountry ? resolveCountryFromHeaders(req) : null;

  const hasHandle = typeof rawHandle === 'string' && rawHandle.trim().length > 0;
  const hasDisplayName = typeof rawDisplayName === 'string' && rawDisplayName.trim().length > 0;

  if (!hasHandle && !hasDisplayName) {
    return res.status(200).json({
      handle: { checked: false, valid: true, available: true },
      displayName: { checked: false, valid: true, available: true },
      detectedCountry,
    });
  }

  const caller = await resolveOptionalAuthUser(req);
  const allowReserved = caller.isAdmin || caller.verified;
  const sb = getServiceSupabase();

  const handleResult: FieldAvailability = { checked: false, valid: true, available: true };
  const displayNameResult: FieldAvailability = { checked: false, valid: true, available: true };

  if (hasHandle && typeof rawHandle === 'string') {
    handleResult.checked = true;
    const handleCheck = validatePublisherId(rawHandle, { allowReserved });
    if (!handleCheck.ok || !handleCheck.value) {
      handleResult.valid = false;
      handleResult.available = false;
      handleResult.code = handleCheck.code;
      handleResult.reason = handleCheck.error || 'Publisher ID is not available.';
    } else {
      let query = sb
        .from('publishers')
        .select('user_id, publisher_id')
        .ilike('publisher_id', escapeIlikeLiteral(handleCheck.value))
        .limit(1);
      if (caller.userId) {
        query = query.neq('user_id', caller.userId);
      }
      const { data: existing, error } = await query;
      if (error) {
        return res.status(500).json({ error: error.message });
      }
      if (existing && existing.length > 0) {
        handleResult.valid = true;
        handleResult.available = false;
        handleResult.code = 'TAKEN';
        handleResult.reason = `Publisher ID "@${handleCheck.value}" is already taken.`;
      } else {
        handleResult.valid = true;
        handleResult.available = true;
        handleResult.reason = `Publisher ID "@${handleCheck.value}" is available.`;
      }
    }
  }

  if (hasDisplayName && typeof rawDisplayName === 'string') {
    displayNameResult.checked = true;
    const nameCheck = validatePublisherDisplayName(rawDisplayName, { allowReserved });
    if (!nameCheck.ok || !nameCheck.value) {
      displayNameResult.valid = false;
      displayNameResult.available = false;
      displayNameResult.code = nameCheck.code;
      displayNameResult.reason = nameCheck.error || 'Display name is not available.';
    } else {
      let query = sb
        .from('publishers')
        .select('user_id, display_name')
        .ilike('display_name', escapeIlikeLiteral(nameCheck.value))
        .limit(1);
      if (caller.userId) {
        query = query.neq('user_id', caller.userId);
      }
      const { data: existing, error } = await query;
      if (error) {
        return res.status(500).json({ error: error.message });
      }
      if (existing && existing.length > 0) {
        displayNameResult.valid = true;
        displayNameResult.available = false;
        displayNameResult.code = 'TAKEN';
        displayNameResult.reason = `Display name "${nameCheck.value}" is already claimed by another publisher.`;
      } else {
        displayNameResult.valid = true;
        displayNameResult.available = true;
        displayNameResult.reason = `Display name "${nameCheck.value}" is available.`;
      }
    }
  }

  return res.status(200).json({
    handle: handleResult,
    displayName: displayNameResult,
    ...(detectedCountry ? { detectedCountry } : {}),
  });
}

/**
 * POST /api/publishers/profile
 * Authenticated endpoint for updating publisher display_name & publisher_id
 * plus optional onboarding metadata (heard_from, role, country, completed).
 */
export async function handlePublisherProfile(req: VercelRequest, res: VercelResponse) {
  if (applyCors(req, res)) return;
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed. Use POST.' });
  }

  const auth = await authenticateRequest(req);
  if (!auth.ok) {
    return res.status(auth.status).json({ error: auth.error });
  }
  const { actor } = auth;
  if (actor.authMethod !== 'jwt') {
    return res.status(403).json({ error: 'Publisher profile updates require an active browser sign-in.' });
  }

  const ipHash = hashIpWithDailySalt(getClientIp(req));
  const okRate = await enforceRateLimit(`pub_profile:${actor.userId}`, 300, 30);
  if (!okRate) {
    return res.status(429).json({ error: 'Too many profile updates. Please wait a few minutes.' });
  }

  const body = (req.body || {}) as Record<string, unknown>;
  const rawHandle = String(body.publisher_id || body.publisherId || '').trim();
  const rawDisplayName = String(body.display_name || body.displayName || '').trim();
  const allowReserved = actor.isAdmin || Boolean(actor.publisher?.verified);

  const handleRes = validatePublisherId(rawHandle, { allowReserved });
  if (!handleRes.ok || !handleRes.value) {
    return res.status(400).json({
      error: handleRes.error || 'Invalid publisher ID.',
      code: handleRes.code || 'INVALID_FORMAT',
      field: 'publisher_id',
    });
  }

  const nameRes = validatePublisherDisplayName(rawDisplayName, { allowReserved });
  if (!nameRes.ok || !nameRes.value) {
    return res.status(400).json({
      error: nameRes.error || 'Invalid display name.',
      code: nameRes.code || 'INVALID_FORMAT',
      field: 'display_name',
    });
  }

  if (!allowReserved) {
    const brandHandle = checkBrandRestriction(handleRes.value);
    if (brandHandle.restricted) {
      return res.status(400).json({
        error: brandHandle.reason,
        code: brandHandle.code,
        field: 'publisher_id',
      });
    }
    const brandName = checkBrandRestriction(nameRes.value);
    if (brandName.restricted) {
      return res.status(400).json({
        error: brandName.reason,
        code: brandName.code,
        field: 'display_name',
      });
    }
  }

  const cleanHandle = handleRes.value;
  const cleanDisplayName = nameRes.value;
  const sb = getServiceSupabase();

  const [{ data: takenHandle, error: errH }, { data: takenName, error: errN }] = await Promise.all([
    sb
      .from('publishers')
      .select('user_id')
      .ilike('publisher_id', escapeIlikeLiteral(cleanHandle))
      .neq('user_id', actor.userId)
      .limit(1),
    sb
      .from('publishers')
      .select('user_id')
      .ilike('display_name', escapeIlikeLiteral(cleanDisplayName))
      .neq('user_id', actor.userId)
      .limit(1),
  ]);

  if (errH) return res.status(500).json({ error: errH.message });
  if (errN) return res.status(500).json({ error: errN.message });

  if (takenHandle && takenHandle.length > 0) {
    return res.status(409).json({
      error: `Publisher ID "@${cleanHandle}" is already taken.`,
      code: 'TAKEN',
      field: 'publisher_id',
    });
  }
  if (takenName && takenName.length > 0) {
    return res.status(409).json({
      error: `Display name "${cleanDisplayName}" is already claimed by another publisher.`,
      code: 'TAKEN',
      field: 'display_name',
    });
  }

  const { data: userLookup } = await sb.auth.admin.getUserById(actor.userId);
  const existingUserMeta = (userLookup?.user?.user_metadata || {}) as Record<string, unknown>;
  const onboardingInput =
    body.onboarding && typeof body.onboarding === 'object'
      ? (body.onboarding as Record<string, unknown>)
      : null;

  const avatarUrl =
    typeof body.avatar_url === 'string' && body.avatar_url.trim()
      ? body.avatar_url.trim().slice(0, 500)
      : typeof existingUserMeta.avatar_url === 'string'
        ? existingUserMeta.avatar_url
        : '';

  const basePayload = {
    user_id: actor.userId,
    publisher_id: cleanHandle,
    display_name: cleanDisplayName,
    avatar_url: avatarUrl,
  };

  const { data: savedProfile, error: upsertErr } = await sb
    .from('publishers')
    .upsert(basePayload, { onConflict: 'user_id' })
    .select()
    .single();

  if (upsertErr) {
    const status = upsertErr.code === '23505' ? 409 : 500;
    return res.status(status).json({ error: upsertErr.message });
  }

  if (onboardingInput) {
    const heardFrom = String(onboardingInput.heardFrom || '').trim().slice(0, 120);
    const role = String(onboardingInput.role || '').trim().slice(0, 120);
    const country = String(onboardingInput.country || '').trim().slice(0, 100);
    const completed = onboardingInput.completed !== false;

    const mergedUserMeta: Record<string, unknown> = {
      ...existingUserMeta,
      onboarding_completed: completed,
      onboarding_completed_at: completed ? new Date().toISOString() : undefined,
      ...(heardFrom ? { onboarding_heard_from: heardFrom } : {}),
      ...(role ? { onboarding_role: role } : {}),
      ...(country ? { onboarding_country: country } : {}),
    };

    await sb.auth.admin.updateUserById(actor.userId, { user_metadata: mergedUserMeta }).catch(() => {});

    // Best-effort sync to optional `publishers` columns if present in DB schema
    const optionalCols: Record<string, unknown> = {};
    if (heardFrom) optionalCols.heard_from = heardFrom;
    if (role) optionalCols.role = role;
    if (country) optionalCols.country = country;
    optionalCols.onboarding_completed = completed;
    await sb
      .from('publishers')
      .update(optionalCols)
      .eq('user_id', actor.userId)
      .then(() => undefined, () => undefined);
  }

  await writeAuditLog(
    actor.userId,
    'publisher.profile.updated',
    cleanHandle,
    { displayName: cleanDisplayName, onboarding: Boolean(onboardingInput) },
    ipHash,
  );

  return res.status(200).json({ profile: savedProfile || basePayload });
}
