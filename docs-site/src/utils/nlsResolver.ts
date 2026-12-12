// Shared Universal %key% NLS Resolver & Safe Review Markdown Renderer
// Guarantees raw `%ext.name%`, `%ext.description%`, and `%command.startServer%`
// tokens NEVER leak into Store cards, Extension Detail pages, or Contributions tabs.

export type NlsDictionary = Record<string, string>;
export type NlsLocaleMap = Record<string, NlsDictionary>;

function normalizeLocale(locale?: string): string {
  return String(locale || 'en').trim().toLowerCase().replace(/_/g, '-');
}

function sanitizeDict(raw: unknown): NlsDictionary {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const out: NlsDictionary = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (typeof v === 'string') {
      out[k] = v;
    } else if (v && typeof v === 'object' && typeof (v as { message?: unknown }).message === 'string') {
      out[k] = (v as { message: string }).message;
    }
  }
  return out;
}

/**
 * Normalizes any raw `manifest_nls` payload into a map of locale -> dictionary.
 * Accepts either:
 *   - Multi-locale map: `{ default: { ... }, en: { ... }, bn: { ... } }`
 *   - Flat single-locale dictionary: `{ "ext.name": "C/C++", "command.startServer": "Start Server" }`
 */
export function normalizeNlsMap(raw: unknown): NlsLocaleMap {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const obj = raw as Record<string, unknown>;
  const values = Object.values(obj);
  if (values.length === 0) return {};

  const isFlat = values.every(
    (v) =>
      typeof v === 'string' ||
      (v && typeof v === 'object' && !Array.isArray(v) && typeof (v as { message?: unknown }).message === 'string'),
  );
  if (isFlat) {
    return { default: sanitizeDict(obj) };
  }

  const map: NlsLocaleMap = {};
  for (const [k, v] of Object.entries(obj)) {
    const dict = sanitizeDict(v);
    if (Object.keys(dict).length > 0) {
      const normKey = normalizeLocale(k);
      if (
        normKey === 'default' ||
        normKey === 'manifest.nls' ||
        normKey === 'manifest.nls.json' ||
        normKey === 'manifest.nls.jsonc' ||
        normKey === 'package.nls' ||
        normKey === 'package.nls.json' ||
        normKey === 'package.nls.jsonc'
      ) {
        map.default = { ...(map.default || {}), ...dict };
      } else {
        const stripped = normKey
          .replace(/^(?:manifest|package)\.nls\./, '')
          .replace(/\.jsonc?$/, '');
        if (stripped) {
          map[stripped] = { ...(map[stripped] || {}), ...dict };
        }
      }
    }
  }
  return map;
}

/**
 * Converts an unresolved NLS key like `command.startServer` or `ext.name` into
 * clean human-readable English text (never leaving `%...%` visible).
 */
export function humanizeNlsKey(key: string, fallbackId?: string): string {
  const trimmed = key.trim();
  if ((trimmed === 'ext.name' || trimmed === 'displayName' || trimmed === 'name') && fallbackId) {
    const tail = fallbackId.includes('.') ? fallbackId.split('.').pop() || fallbackId : fallbackId;
    return tail
      .replace(/[-_]+/g, ' ')
      .replace(/([a-z])([A-Z])/g, '$1 $2')
      .replace(/\b\w/g, (c) => c.toUpperCase())
      .trim();
  }
  if (trimmed === 'ext.description' || trimmed === 'description') {
    return '';
  }

  const lastSeg = trimmed.includes('.') ? trimmed.split('.').pop() || trimmed : trimmed;
  return lastSeg
    .replace(/[-_]+/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();
}

export function lookupNlsKey(
  key: string,
  nlsMapRaw: unknown,
  locale: string = 'en',
): string | undefined {
  const map = normalizeNlsMap(nlsMapRaw);
  const norm = normalizeLocale(locale);
  const base = norm.split('-')[0] || 'en';
  const exactDict = map[norm] || {};
  const baseDict = map[base] || {};
  const defaultDict = map.default || map.en || {};
  const hit = exactDict[key] || baseDict[key] || defaultDict[key];
  return typeof hit === 'string' && hit.length > 0 ? hit : undefined;
}

export function resolveNlsString(
  input: string | undefined | null,
  nlsMapRaw: unknown,
  locale: string = 'en',
  fallbackId?: string,
): string {
  if (typeof input !== 'string' || !input) return '';
  if (!input.includes('%')) return input;

  const map = normalizeNlsMap(nlsMapRaw);
  const norm = normalizeLocale(locale);
  const base = norm.split('-')[0] || 'en';

  const exactDict = map[norm] || {};
  const baseDict = map[base] || {};
  const defaultDict = map.default || map.en || {};

  return input.replace(/%([^%\s]+)%/g, (_full, key: string) => {
    const hit = exactDict[key] || baseDict[key] || defaultDict[key];
    if (typeof hit === 'string' && hit.length > 0) return hit;
    return humanizeNlsKey(key, fallbackId);
  });
}

/**
 * Resolves an extension's localized name/description even when the catalog DB row
 * stored a fallback value (e.g. "Cpp" or "") while `manifest` / `manifest_nls`
 * holds the real `%ext.name%` / `%ext.description%` translations.
 */
export function resolveExtensionDisplayName(
  storedName: string | undefined | null,
  manifestRawName: string | undefined | null,
  nlsMapRaw: unknown,
  locale: string = 'en',
  extId?: string,
): string {
  if (typeof manifestRawName === 'string' && manifestRawName.includes('%')) {
    const resolved = resolveNlsString(manifestRawName, nlsMapRaw, locale, extId).trim();
    const idFallback = humanizeNlsKey('ext.name', extId);
    if (resolved && resolved !== idFallback) return resolved;
  }
  const fromStored = resolveNlsString(storedName, nlsMapRaw, locale, extId).trim();
  const idFallback = humanizeNlsKey('ext.name', extId);
  if (fromStored && fromStored !== idFallback && fromStored !== extId) {
    return fromStored;
  }
  const nlsHit = lookupNlsKey('ext.name', nlsMapRaw, locale) || lookupNlsKey('displayName', nlsMapRaw, locale);
  if (nlsHit) return nlsHit;
  return fromStored || idFallback || extId || '';
}

export function resolveExtensionDisplayDescription(
  storedDesc: string | undefined | null,
  manifestRawDesc: string | undefined | null,
  nlsMapRaw: unknown,
  locale: string = 'en',
  extId?: string,
): string {
  if (typeof manifestRawDesc === 'string' && manifestRawDesc.includes('%')) {
    const resolved = resolveNlsString(manifestRawDesc, nlsMapRaw, locale, extId).trim();
    if (resolved) return resolved;
  }
  const fromStored = resolveNlsString(storedDesc, nlsMapRaw, locale, extId).trim();
  if (fromStored) return fromStored;
  return lookupNlsKey('ext.description', nlsMapRaw, locale) || lookupNlsKey('description', nlsMapRaw, locale) || '';
}

export function resolveNlsDeep<T>(
  value: T,
  nlsMapRaw: unknown,
  locale: string = 'en',
  fallbackId?: string,
): T {
  if (typeof value === 'string') {
    return resolveNlsString(value, nlsMapRaw, locale, fallbackId) as unknown as T;
  }
  if (Array.isArray(value)) {
    return value.map((item) => resolveNlsDeep(item, nlsMapRaw, locale, fallbackId)) as unknown as T;
  }
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      out[k] = resolveNlsDeep(v, nlsMapRaw, locale, fallbackId);
    }
    return out as T;
  }
  return value;
}

export function hasNlsTokens(value: unknown): boolean {
  if (typeof value === 'string') return /%[^%\s]+%/.test(value);
  if (Array.isArray(value)) return value.some((v) => hasNlsTokens(v));
  if (value && typeof value === 'object') return Object.values(value as Record<string, unknown>).some((v) => hasNlsTokens(v));
  return false;
}

/**
 * Safe subset markdown token parser for reviews & replies:
 * - No raw HTML
 * - No images in v1
 * - Only http:// and https:// links allowed (rendered with rel="nofollow noopener noreferrer")
 * - Supports inline `code`, **bold**, *italic*, and links [text](https://...)
 */
export type SafeInlineToken =
  | { type: 'text'; text: string }
  | { type: 'code'; text: string }
  | { type: 'bold'; text: string }
  | { type: 'italic'; text: string }
  | { type: 'link'; text: string; href: string };

export function parseSafeReviewMarkdown(raw: string): SafeInlineToken[][] {
  const lines = String(raw || '').replace(/\r\n/g, '\n').split('\n');
  const TOKEN_RE = /(`[^`\n]+`|\*\*[^*\n]+\*\*|\*[^*\n]+\*|\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\))/g;

  return lines.map((line) => {
    const tokens: SafeInlineToken[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    TOKEN_RE.lastIndex = 0;

    while ((match = TOKEN_RE.exec(line)) !== null) {
      if (match.index > lastIndex) {
        tokens.push({ type: 'text', text: line.slice(lastIndex, match.index) });
      }
      const full = match[0];
      if (full.startsWith('`') && full.endsWith('`')) {
        tokens.push({ type: 'code', text: full.slice(1, -1) });
      } else if (full.startsWith('**') && full.endsWith('**')) {
        tokens.push({ type: 'bold', text: full.slice(2, -2) });
      } else if (full.startsWith('*') && full.endsWith('*')) {
        tokens.push({ type: 'italic', text: full.slice(1, -1) });
      } else if (match[2] && match[3]) {
        try {
          const parsedUrl = new URL(match[3]);
          if (parsedUrl.protocol === 'http:' || parsedUrl.protocol === 'https:') {
            tokens.push({ type: 'link', text: match[2], href: parsedUrl.toString() });
          } else {
            tokens.push({ type: 'text', text: full });
          }
        } catch {
          tokens.push({ type: 'text', text: full });
        }
      }
      lastIndex = match.index + full.length;
    }

    if (lastIndex < line.length) {
      tokens.push({ type: 'text', text: line.slice(lastIndex) });
    }
    return tokens;
  });
}
