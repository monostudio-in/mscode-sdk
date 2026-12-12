import {
  checkBrandRestriction,
  normalizePublisherHandle,
  validateAndBuildExtensionId,
  validatePublisherDisplayName,
  validatePublisherId,
  type ValidationErrorCode,
} from '@site/api/_lib/validation';
import { supabase, isSupabaseConfigured, type PublisherProfile } from '@site/src/hooks/useAuth';

export {
  checkBrandRestriction,
  normalizePublisherHandle,
  validateAndBuildExtensionId,
  validatePublisherDisplayName,
  validatePublisherId,
  type ValidationErrorCode,
};

export interface LiveAvailabilityField {
  checked: boolean;
  valid: boolean;
  available: boolean;
  code?: ValidationErrorCode;
  reason: string;
  offlineFallback?: boolean;
}

export interface LiveAvailabilityResponse {
  handle: LiveAvailabilityField;
  displayName: LiveAvailabilityField;
}

function escapeIlikeLiteral(value: string): string {
  return value.replace(/[\\%_]/g, '\\$&');
}

export function isProfileIdentityRestrictionError(message?: string | null, code?: string | null): boolean {
  if (
    code === 'RESERVED_MONO_STUDIO' ||
    code === 'RESERVED_NAMESPACE' ||
    code === 'PUBLISHER_PROFILE_MISSING'
  ) {
    return true;
  }
  const msg = String(message || '').toLowerCase();
  return (
    msg.includes('mono studio') ||
    msg.includes('monostudio') ||
    msg.includes('reserved') ||
    msg.includes('publisher profile') ||
    msg.includes('publisher handle') ||
    msg.includes('publisher id') ||
    msg.includes('display name')
  );
}

/**
 * Checks real-time availability & brand rules for Publisher ID and Display Name.
 * Queries `/api/publishers/availability` first, then falls back cleanly to direct
 * Supabase query if running under `docusaurus start` without `/api` serverless functions.
 */
export async function checkLivePublisherAvailability(params: {
  handle?: string;
  displayName?: string;
  userId?: string;
  allowReserved?: boolean;
  signal?: AbortSignal;
}): Promise<LiveAvailabilityResponse> {
  const handleInput = String(params.handle || '').trim();
  const nameInput = String(params.displayName || '').trim();
  const allowReserved = Boolean(params.allowReserved);

  const localHandle = handleInput
    ? validatePublisherId(handleInput, { allowReserved })
    : { ok: true, value: '' };
  const localName = nameInput
    ? validatePublisherDisplayName(nameInput, { allowReserved })
    : { ok: true, value: '' };

  const buildLocalField = (
    checked: boolean,
    res: { ok: boolean; error?: string; code?: ValidationErrorCode },
    okReason: string,
  ): LiveAvailabilityField => ({
    checked,
    valid: res.ok,
    available: res.ok,
    code: res.code,
    reason: res.ok ? okReason : res.error || 'Not available.',
  });

  // Short-circuit if nothing valid needs a network lookup
  if ((!handleInput || !localHandle.ok) && (!nameInput || !localName.ok)) {
    return {
      handle: buildLocalField(
        Boolean(handleInput),
        localHandle,
        'Available',
      ),
      displayName: buildLocalField(
        Boolean(nameInput),
        localName,
        'Available',
      ),
    };
  }

  let accessToken: string | null = null;
  if (isSupabaseConfigured) {
    try {
      const { data } = await supabase.auth.getSession();
      accessToken = data.session?.access_token || null;
    } catch {
      accessToken = null;
    }
  }

  const query = new URLSearchParams();
  if (handleInput && localHandle.ok) query.set('handle', handleInput);
  if (nameInput && localName.ok) query.set('displayName', nameInput);

  try {
    const apiRes = await fetch(`/api/publishers/availability?${query.toString()}`, {
      method: 'GET',
      headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : undefined,
      signal: params.signal,
    });
    if (apiRes.ok) {
      const json = await apiRes.json();
      return {
        handle: handleInput
          ? localHandle.ok
            ? {
                checked: true,
                valid: Boolean(json?.handle?.valid ?? true),
                available: Boolean(json?.handle?.available),
                code: json?.handle?.code,
                reason: String(json?.handle?.reason || (json?.handle?.available ? 'Available' : 'Not available')),
              }
            : buildLocalField(true, localHandle, 'Available')
          : buildLocalField(false, { ok: true }, ''),
        displayName: nameInput
          ? localName.ok
            ? {
                checked: true,
                valid: Boolean(json?.displayName?.valid ?? true),
                available: Boolean(json?.displayName?.available),
                code: json?.displayName?.code,
                reason: String(json?.displayName?.reason || (json?.displayName?.available ? 'Available' : 'Not available')),
              }
            : buildLocalField(true, localName, 'Available')
          : buildLocalField(false, { ok: true }, ''),
      };
    }
  } catch (err: any) {
    if (err?.name === 'AbortError') throw err;
  }

  // Fallback to direct Supabase query (for local Docusaurus dev without Vercel functions)
  if (isSupabaseConfigured) {
    let handleField = buildLocalField(Boolean(handleInput), localHandle, 'Available');
    let nameField = buildLocalField(Boolean(nameInput), localName, 'Available');

    try {
      if (handleInput && localHandle.ok && localHandle.value) {
        let q = supabase
          .from('publishers')
          .select('user_id')
          .ilike('publisher_id', escapeIlikeLiteral(localHandle.value))
          .limit(1);
        if (params.userId) q = q.neq('user_id', params.userId);
        const { data } = await q;
        if (data && data.length > 0) {
          handleField = {
            checked: true,
            valid: true,
            available: false,
            code: 'TAKEN',
            reason: `Publisher ID "@${localHandle.value}" is already taken.`,
          };
        } else {
          handleField = {
            checked: true,
            valid: true,
            available: true,
            reason: `Publisher ID "@${localHandle.value}" is available.`,
          };
        }
      }

      if (nameInput && localName.ok && localName.value) {
        let q = supabase
          .from('publishers')
          .select('user_id')
          .ilike('display_name', escapeIlikeLiteral(localName.value))
          .limit(1);
        if (params.userId) q = q.neq('user_id', params.userId);
        const { data } = await q;
        if (data && data.length > 0) {
          nameField = {
            checked: true,
            valid: true,
            available: false,
            code: 'TAKEN',
            reason: `Display name "${localName.value}" is already claimed.`,
          };
        } else {
          nameField = {
            checked: true,
            valid: true,
            available: true,
            reason: `Display name "${localName.value}" is available.`,
          };
        }
      }

      return { handle: handleField, displayName: nameField };
    } catch {
      // Ignore network issues and return format-level check below
    }
  }

  return {
    handle: {
      ...buildLocalField(
        Boolean(handleInput),
        localHandle,
        localHandle.ok && localHandle.value ? `Available (@${localHandle.value})` : 'Available',
      ),
      offlineFallback: !isSupabaseConfigured,
    },
    displayName: {
      ...buildLocalField(
        Boolean(nameInput),
        localName,
        localName.ok && localName.value ? `Available ("${localName.value}")` : 'Available',
      ),
      offlineFallback: !isSupabaseConfigured,
    },
  };
}

export function countryCodeToName(codeRaw?: string | null): string | null {
  const code = String(codeRaw || '').trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(code) || code === 'XX' || code === 'T1') return null;
  try {
    if (typeof Intl !== 'undefined' && typeof Intl.DisplayNames === 'function') {
      const display = new Intl.DisplayNames(['en'], { type: 'region' });
      const name = display.of(code);
      if (name && name !== code) return name;
    }
  } catch {
    // Fallback below if Intl.DisplayNames is unavailable
  }
  return null;
}

/**
 * Detects the visitor's country over the network:
 * 1) Same-origin `/api/publishers/availability?detectCountry=1` (Vercel/edge IP geo headers)
 * 2) Lightweight public geo IP endpoints (`api.country.is`, `ipwho.is`) for local/static runs
 * Returns `null` if unavailable so UI stays cleanly on "Select country" without wrong guesses.
 */
export async function detectNetworkCountry(
  signal?: AbortSignal,
): Promise<{ code?: string; name: string } | null> {
  try {
    const apiRes = await fetch('/api/publishers/availability?detectCountry=1', {
      method: 'GET',
      signal,
    });
    if (apiRes.ok) {
      const json = await apiRes.json();
      const rawName = String(json?.detectedCountry?.name || '').trim();
      const rawCode = String(json?.detectedCountry?.code || '').trim().toUpperCase();
      const resolvedName = (rawCode ? countryCodeToName(rawCode) : null) || rawName;
      if (resolvedName && resolvedName !== rawCode) {
        return { code: rawCode || undefined, name: resolvedName };
      }
    }
  } catch (err: any) {
    if (err?.name === 'AbortError') return null;
  }

  try {
    const res = await fetch('https://api.country.is/', { method: 'GET', signal });
    if (res.ok) {
      const data = await res.json();
      const code = String(data?.country || '').trim().toUpperCase();
      const name = countryCodeToName(code);
      if (name) return { code, name };
    }
  } catch (err: any) {
    if (err?.name === 'AbortError') return null;
  }

  try {
    const res = await fetch('https://ipwho.is/?fields=success,country,country_code', {
      method: 'GET',
      signal,
    });
    if (res.ok) {
      const data = await res.json();
      if (data?.success !== false) {
        const code = String(data?.country_code || '').trim().toUpperCase();
        const name = (code ? countryCodeToName(code) : null) || String(data?.country || '').trim();
        if (name) return { code: code || undefined, name };
      }
    }
  } catch {
    // Silent fallback — return null so UI stays at "Select country"
  }

  return null;
}

export interface OnboardingPayload {
  heardFrom: string;
  role: string;
  country: string;
  completed?: boolean;
}

export async function savePublisherProfile(params: {
  user: any;
  handle: string;
  displayName: string;
  avatarUrl?: string;
  allowReserved?: boolean;
  onboarding?: OnboardingPayload;
}): Promise<PublisherProfile> {
  const handleCheck = validatePublisherId(params.handle, { allowReserved: params.allowReserved });
  if (!handleCheck.ok || !handleCheck.value) {
    throw new Error(handleCheck.error || 'Invalid publisher ID.');
  }
  const nameCheck = validatePublisherDisplayName(params.displayName, { allowReserved: params.allowReserved });
  if (!nameCheck.ok || !nameCheck.value) {
    throw new Error(nameCheck.error || 'Invalid display name.');
  }

  if (!isSupabaseConfigured || !params.user?.id) {
    throw new Error('Supabase authentication is required to save profile settings.');
  }

  const { data: sessionData } = await supabase.auth.getSession();
  const accessToken = sessionData.session?.access_token;

  if (accessToken) {
    try {
      const res = await fetch('/api/publishers/profile', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          publisher_id: handleCheck.value,
          display_name: nameCheck.value,
          avatar_url: params.avatarUrl || '',
          onboarding: params.onboarding,
        }),
      });
      if (res.status !== 404 && res.status !== 502) {
        const json = await res.json();
        if (!res.ok) {
          throw new Error(json?.error || `Failed to save profile (${res.status}).`);
        }
        if (params.onboarding) {
          await supabase.auth.refreshSession().catch(() => {});
        }
        return (json.profile || {
          user_id: params.user.id,
          publisher_id: handleCheck.value,
          display_name: nameCheck.value,
          avatar_url: params.avatarUrl || '',
        }) as PublisherProfile;
      }
    } catch (err: any) {
      if (err?.message && !String(err.message).includes('Failed to fetch')) {
        throw err;
      }
    }
  }

  // Fallback for local Docusaurus dev server when Vercel /api is not mounted
  const [{ data: takenH }, { data: takenN }] = await Promise.all([
    supabase
      .from('publishers')
      .select('user_id')
      .ilike('publisher_id', escapeIlikeLiteral(handleCheck.value))
      .neq('user_id', params.user.id)
      .limit(1),
    supabase
      .from('publishers')
      .select('user_id')
      .ilike('display_name', escapeIlikeLiteral(nameCheck.value))
      .neq('user_id', params.user.id)
      .limit(1),
  ]);

  if (takenH && takenH.length > 0) {
    throw new Error(`Publisher ID "@${handleCheck.value}" is already taken.`);
  }
  if (takenN && takenN.length > 0) {
    throw new Error(`Display name "${nameCheck.value}" is already claimed.`);
  }

  const payload: PublisherProfile = {
    user_id: params.user.id,
    publisher_id: handleCheck.value,
    display_name: nameCheck.value,
    avatar_url: params.avatarUrl || params.user?.user_metadata?.avatar_url || '',
  };

  const { data, error } = await supabase
    .from('publishers')
    .upsert(payload, { onConflict: 'user_id' })
    .select()
    .single();
  if (error) throw error;

  if (params.onboarding) {
    await supabase.auth
      .updateUser({
        data: {
          onboarding_completed: params.onboarding.completed !== false,
          onboarding_heard_from: params.onboarding.heardFrom,
          onboarding_role: params.onboarding.role,
          onboarding_country: params.onboarding.country,
        },
      })
      .catch(() => {});
  }

  return (data as PublisherProfile) || payload;
}
