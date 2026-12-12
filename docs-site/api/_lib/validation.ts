// Shared Marketplace Validation, ID Grammar, Semver & Reserved Namespace Core
// Used across ALL Vercel API endpoints, CLI, Portal, and tests.

export const SEGMENT_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
export const PUBLISHER_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
export const SEMVER_RE = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$/;

export const MAX_REGISTRY_ID_LENGTH = 100;
export const MAX_PUBLISHER_LENGTH = 39;
export const MIN_PUBLISHER_LENGTH = 2;
export const MAX_MANIFEST_NAME_LENGTH = 120;
export const MAX_SHORT_DESCRIPTION_LENGTH = 200;
export const MAX_CATEGORY_LENGTH = 40;
export const MAX_TAGS_COUNT = 12;
export const MAX_TAG_LENGTH = 32;
export const MAX_REVIEW_BODY_LENGTH = 4000;
export const MAX_REPLY_BODY_LENGTH = 2000;
export const MAX_UPLOAD_BYTES = 50 * 1024 * 1024; // 50 MB
export const MAX_UNCOMPRESSED_BYTES = 200 * 1024 * 1024; // 200 MB
export const MAX_ARCHIVE_ENTRIES = 5000;
export const MAX_COMPRESSION_RATIO = 100;

/**
 * Reserved publisher namespaces and imitated third-party prefixes.
 * Only officially verified publishers mapped by an administrator may publish under these namespaces.
 */
export const RESERVED_NAMESPACES = new Set([
  'mono',
  'mscode',
  'monostudio',
  'official',
  'ms-python',
  'esbenp',
  'microsoft',
  'vscode',
  'admin',
  'system',
  'internal',
  'api',
  'store',
  'builtin',
]);

export const BUILTIN_EXTENSION_IDS = new Set([
  'mscode.lang-pack-bn',
  'mscode.lang-pack-hi',
  'monostudio.lang-pack-bn',
  'monostudio.lang-pack-hi',
]);

export const ALLOWED_CATEGORIES = new Set([
  'Language Support',
  'Themes',
  'Formatters',
  'Linters',
  'Snippets',
  'AI',
  'Debuggers',
  'Other',
]);

export type ValidationErrorCode =
  | 'INVALID_FORMAT'
  | 'RESERVED_MONO_STUDIO'
  | 'RESERVED_NAMESPACE'
  | 'TAKEN';

export interface ValidationResult<T = void> {
  ok: boolean;
  error?: string;
  code?: ValidationErrorCode;
  value?: T;
}

export const MIN_DISPLAY_NAME_LENGTH = 2;
export const MAX_DISPLAY_NAME_LENGTH = 60;

function stripDiacriticsLower(raw: string): string {
  return String(raw || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function toBrandLeet(s: string): string {
  return s
    .replace(/[0]/g, 'o')
    .replace(/[1!|]/g, 'i')
    .replace(/[3]/g, 'e')
    .replace(/[4@]/g, 'a')
    .replace(/[5$]/g, 's')
    .replace(/[7]/g, 't')
    .replace(/[8]/g, 'b');
}

function levenshteinDistance(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  const prev = new Array<number>(b.length + 1);
  const curr = new Array<number>(b.length + 1);
  for (let j = 0; j <= b.length; j++) prev[j] = j;

  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
  }
  return prev[b.length];
}

/**
 * Checks whether a publisher handle, display name, or namespace prefix closely
 * resembles or impersonates Mono Studio / MSCode official branding
 * (e.g. mono.studio, monostudio, mono_studio, mono-studio, m0nostudi0, etc.).
 */
export function checkBrandRestriction(
  raw: string,
): { restricted: boolean; code?: 'RESERVED_MONO_STUDIO' | 'RESERVED_NAMESPACE'; reason?: string } {
  const lowered = stripDiacriticsLower(raw);
  if (!lowered) return { restricted: false };

  const compact = lowered.replace(/[^a-z0-9]/g, '');
  const leetCompact = toBrandLeet(compact);
  const tokens = lowered.split(/[^a-z0-9]+/).filter(Boolean);
  const leetTokens = tokens.map((t) => toBrandLeet(t));

  // Direct Mono Studio compound lookalikes (regardless of separators like . _ - spaces)
  const monoStudioStems = [
    'monostudio',
    'monostud',
    'monostdio',
    'monostdo',
    'monostd',
    'monostudlo',
    'monocode',
    'mscode',
  ];

  for (const stem of monoStudioStems) {
    if (compact.includes(stem) || leetCompact.includes(stem)) {
      return {
        restricted: true,
        code: 'RESERVED_MONO_STUDIO',
        reason: `"${raw.trim()}" closely resembles Mono Studio official branding and is reserved.`,
      };
    }
  }

  // Fuzzy similarity on compact brand skeleton ("monostudio" / "monocode")
  if (leetCompact.length >= 7 && leetCompact.length <= 13) {
    if (
      levenshteinDistance(leetCompact, 'monostudio') <= 2 ||
      levenshteinDistance(leetCompact, 'monostudlo') <= 2
    ) {
      return {
        restricted: true,
        code: 'RESERVED_MONO_STUDIO',
        reason: `"${raw.trim()}" is too similar to "Mono Studio" and is reserved for official publishers.`,
      };
    }
  }

  // Token-level checks: e.g. "Mono Studio", "mono.studio", "mono_acme_studio", "mono-official"
  const hasMonoToken = leetTokens.some((t) => t === 'mono' || levenshteinDistance(t, 'mono') === 0);
  const hasStudioLikeToken = leetTokens.some(
    (t) =>
      t === 'studio' ||
      t === 'stud1o' ||
      t === 'studlo' ||
      t === 'stdo' ||
      t === 'std' ||
      t === 'official' ||
      t === 'code' ||
      t === 'team' ||
      (t.length >= 5 && t.length <= 8 && levenshteinDistance(t, 'studio') <= 2),
  );
  if (hasMonoToken && hasStudioLikeToken) {
    return {
      restricted: true,
      code: 'RESERVED_MONO_STUDIO',
      reason: `"${raw.trim()}" closely resembles Mono Studio and cannot be used unless verified by an administrator.`,
    };
  }

  // Reserved namespace exact or separator-collapsed matches
  if (
    RESERVED_NAMESPACES.has(lowered) ||
    RESERVED_NAMESPACES.has(compact) ||
    RESERVED_NAMESPACES.has(leetCompact)
  ) {
    const isMono =
      compact === 'mono' ||
      compact === 'monostudio' ||
      compact === 'mscode' ||
      leetCompact === 'mono' ||
      leetCompact === 'monostudio' ||
      leetCompact === 'mscode';
    return {
      restricted: true,
      code: isMono ? 'RESERVED_MONO_STUDIO' : 'RESERVED_NAMESPACE',
      reason: isMono
        ? `"${raw.trim()}" is a reserved Mono Studio identifier.`
        : `Publisher identifier "${raw.trim()}" is reserved.`,
    };
  }

  return { restricted: false };
}

export function normalizePublisherHandle(raw: string): string {
  return String(raw || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-');
}

export function validatePublisherId(
  raw: string,
  options: { allowReserved?: boolean } = {},
): ValidationResult<string> {
  const trimmed = String(raw || '').trim();
  const publisher = trimmed.toLowerCase();

  // Check brand impersonation on the raw input BEFORE collapsing dots/underscores
  if (!options.allowReserved && trimmed) {
    const brandCheck = checkBrandRestriction(trimmed);
    if (brandCheck.restricted) {
      return {
        ok: false,
        code: brandCheck.code,
        error: brandCheck.reason,
      };
    }
  }

  if (publisher.length < MIN_PUBLISHER_LENGTH || publisher.length > MAX_PUBLISHER_LENGTH) {
    return {
      ok: false,
      code: 'INVALID_FORMAT',
      error: `Publisher ID must be between ${MIN_PUBLISHER_LENGTH} and ${MAX_PUBLISHER_LENGTH} characters.`,
    };
  }
  if (!PUBLISHER_RE.test(publisher)) {
    return {
      ok: false,
      code: 'INVALID_FORMAT',
      error: 'Publisher ID may only contain lowercase letters, numbers, and single hyphens (e.g. "acme-dev").',
    };
  }
  if (!options.allowReserved && RESERVED_NAMESPACES.has(publisher)) {
    return {
      ok: false,
      code: 'RESERVED_NAMESPACE',
      error: `Publisher ID "${publisher}" is reserved.`,
    };
  }
  return { ok: true, value: publisher };
}

export function validatePublisherDisplayName(
  raw: string,
  options: { allowReserved?: boolean } = {},
): ValidationResult<string> {
  const displayName = String(raw || '').replace(/\s+/g, ' ').trim();
  if (displayName.length < MIN_DISPLAY_NAME_LENGTH || displayName.length > MAX_DISPLAY_NAME_LENGTH) {
    return {
      ok: false,
      code: 'INVALID_FORMAT',
      error: `Display name must be between ${MIN_DISPLAY_NAME_LENGTH} and ${MAX_DISPLAY_NAME_LENGTH} characters.`,
    };
  }
  if (!options.allowReserved) {
    const brandCheck = checkBrandRestriction(displayName);
    if (brandCheck.restricted) {
      return {
        ok: false,
        code: brandCheck.code,
        error: brandCheck.reason,
      };
    }
  }
  return { ok: true, value: displayName };
}

/**
 * Validates manifest.id (`segment(.segment)*`, 1..3 segments) and constructs the
 * canonical registry ID `<publisher>.<manifestId>` (without doubling `<publisher>.<publisher>.`).
 *
 * Supports real dot-containing manifest IDs such as:
 *   language-support.cpp, language-support.dart, code-runner, mono-live-server
 */
export function validateAndBuildExtensionId(
  publisherRaw: string,
  manifestIdRaw: string,
  options: { allowReserved?: boolean; allowImitatedPrefix?: boolean } = {},
): ValidationResult<{ publisher: string; manifestId: string; registryId: string }> {
  const pubRes = validatePublisherId(publisherRaw, { allowReserved: options.allowReserved });
  if (!pubRes.ok || !pubRes.value) {
    return { ok: false, code: pubRes.code, error: pubRes.error };
  }
  const publisher = pubRes.value;

  const manifestId = String(manifestIdRaw || '').trim().toLowerCase();
  if (!manifestId) {
    return { ok: false, code: 'INVALID_FORMAT', error: 'manifest.id is required.' };
  }

  const rawSegments = manifestId.split('.');
  if (rawSegments.length < 1 || rawSegments.length > 3) {
    return { ok: false, code: 'INVALID_FORMAT', error: 'manifest.id must have between 1 and 3 dot-separated segments.' };
  }

  for (const seg of rawSegments) {
    if (!SEGMENT_RE.test(seg) || seg.length > 64) {
      return {
        ok: false,
        code: 'INVALID_FORMAT',
        error: `Invalid segment "${seg}" in manifest.id. Segments must match [a-z0-9]+(-[a-z0-9]+)* and be <= 64 chars.`,
      };
    }
  }

  // Block imitated third-party ecosystem or Mono Studio prefixes unless explicitly allowed
  if (!options.allowImitatedPrefix && rawSegments.length >= 2 && rawSegments[0] !== publisher) {
    const prefixCheck = checkBrandRestriction(rawSegments[0]);
    if (prefixCheck.restricted || RESERVED_NAMESPACES.has(rawSegments[0])) {
      return {
        ok: false,
        code: prefixCheck.code || 'RESERVED_NAMESPACE',
        error: `manifest.id prefix "${rawSegments[0]}" is reserved. Rename your extension ID under your own namespace (e.g. "${rawSegments.slice(1).join('.')}").`,
      };
    }
  }

  // Also ensure the combined dotted tail/id doesn't impersonate Mono Studio (e.g. "mono.studio.ext")
  if (!options.allowReserved && !options.allowImitatedPrefix) {
    const joinedTwo = rawSegments.slice(0, 2).join('.');
    const pairCheck = checkBrandRestriction(joinedTwo);
    if (pairCheck.restricted) {
      return {
        ok: false,
        code: pairCheck.code,
        error: `Extension ID prefix "${joinedTwo}" closely resembles Mono Studio branding and is reserved.`,
      };
    }
  }

  // Avoid doubling publisher prefix if manifest.id already starts with `<publisher>.`
  const registryId =
    rawSegments[0] === publisher && rawSegments.length >= 2
      ? manifestId
      : `${publisher}.${manifestId}`;

  const totalSegments = registryId.split('.');
  if (totalSegments.length < 2 || totalSegments.length > 4) {
    return { ok: false, code: 'INVALID_FORMAT', error: 'Canonical extension ID must contain 2 to 4 dot-separated segments.' };
  }

  if (registryId.length > MAX_REGISTRY_ID_LENGTH) {
    return {
      ok: false,
      code: 'INVALID_FORMAT',
      error: `Canonical extension ID exceeds maximum length (${MAX_REGISTRY_ID_LENGTH} chars).`,
    };
  }

  if (BUILTIN_EXTENSION_IDS.has(registryId)) {
    return {
      ok: false,
      code: 'RESERVED_NAMESPACE',
      error: `Extension ID "${registryId}" is reserved for built-in packages.`,
    };
  }

  return { ok: true, value: { publisher, manifestId, registryId } };
}

export function validateRegistryId(registryIdRaw: string): ValidationResult<string> {
  const id = String(registryIdRaw || '').trim().toLowerCase();
  const segments = id.split('.');
  if (segments.length < 2 || segments.length > 4 || id.length > MAX_REGISTRY_ID_LENGTH) {
    return { ok: false, error: 'Invalid registry extension ID format.' };
  }
  for (const seg of segments) {
    if (!SEGMENT_RE.test(seg) || seg.length > 64) {
      return { ok: false, error: `Invalid extension ID segment "${seg}".` };
    }
  }
  return { ok: true, value: id };
}

export function validateSemver(versionRaw: string): ValidationResult<string> {
  const v = String(versionRaw || '').trim().replace(/^v/i, '');
  if (!SEMVER_RE.test(v) || v.length > 64) {
    return { ok: false, error: `Invalid SemVer version "${versionRaw}". Expected MAJOR.MINOR.PATCH.` };
  }
  return { ok: true, value: v };
}

export function compareSemver(aRaw: string, bRaw: string): number {
  const aMatch = SEMVER_RE.exec(aRaw.trim().replace(/^v/i, ''));
  const bMatch = SEMVER_RE.exec(bRaw.trim().replace(/^v/i, ''));
  if (!aMatch || !bMatch) return 0;

  for (let i = 1; i <= 3; i++) {
    const diff = Number(aMatch[i]) - Number(bMatch[i]);
    if (diff !== 0) return diff > 0 ? 1 : -1;
  }

  const preA = aMatch[4] || '';
  const preB = bMatch[4] || '';
  if (!preA && preB) return 1;
  if (preA && !preB) return -1;
  if (preA === preB) return 0;

  const partsA = preA.split('.');
  const partsB = preB.split('.');
  const max = Math.max(partsA.length, partsB.length);
  for (let i = 0; i < max; i++) {
    if (i >= partsA.length) return -1;
    if (i >= partsB.length) return 1;
    const pA = partsA[i];
    const pB = partsB[i];
    const nA = /^\d+$/.test(pA);
    const nB = /^\d+$/.test(pB);
    if (nA && nB) {
      const d = Number(pA) - Number(pB);
      if (d !== 0) return d > 0 ? 1 : -1;
    } else if (nA !== nB) {
      return nA ? -1 : 1;
    } else if (pA !== pB) {
      return pA > pB ? 1 : -1;
    }
  }
  return 0;
}

export function isVersionStrictlyGreater(candidate: string, current: string | null | undefined): boolean {
  if (!current) return true;
  return compareSemver(candidate, current) > 0;
}

export function buildReleaseTag(registryId: string, version: string): string {
  return `${registryId}@${version}`;
}

export function buildAssetFilename(registryId: string, version: string): string {
  return `${registryId}-${version}.msxt`;
}

export function validateTextFields(input: {
  name?: string;
  shortDescription?: string;
  category?: string;
  tags?: unknown;
}): ValidationResult<{
  name: string;
  shortDescription: string;
  category: string;
  tags: string[];
}> {
  const name = String(input.name || '').trim();
  if (!name || name.length > MAX_MANIFEST_NAME_LENGTH) {
    return {
      ok: false,
      error: `Extension name is required and must be <= ${MAX_MANIFEST_NAME_LENGTH} characters.`,
    };
  }
  if (/%[^%\s]+%/.test(name)) {
    return {
      ok: false,
      error: 'Resolved extension name cannot contain raw %key% NLS placeholders.',
    };
  }

  const shortDescription = String(input.shortDescription || '').trim().slice(0, MAX_SHORT_DESCRIPTION_LENGTH);
  if (/%[^%\s]+%/.test(shortDescription)) {
    return {
      ok: false,
      error: 'Resolved short description cannot contain raw %key% NLS placeholders.',
    };
  }

  const rawCat = String(input.category || 'Other').trim();
  const category = ALLOWED_CATEGORIES.has(rawCat) ? rawCat : 'Other';

  const tags: string[] = [];
  if (Array.isArray(input.tags)) {
    for (const item of input.tags) {
      const t = String(item || '').trim().toLowerCase().slice(0, MAX_TAG_LENGTH);
      if (t && !tags.includes(t)) tags.push(t);
      if (tags.length >= MAX_TAGS_COUNT) break;
    }
  }

  return { ok: true, value: { name, shortDescription, category, tags } };
}
