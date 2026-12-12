import JSZip from 'jszip';
import semver from 'semver';
import { resolveNlsDeep, resolveNlsString, type NlsLocaleMap } from '@site/src/utils/nlsResolver';

const MAX_PACKAGE_BYTES = 50 * 1024 * 1024; // 50 MB
const SEGMENT_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export interface ParsedMsxtPackage {
  file: File;
  fileName: string;
  sizeBytes: number;
  sizeFormatted: string;
  id: string;
  name: string;
  publisher: string;
  version: string;
  description: string;
  category: string;
  tags: string[];
  activates: string[];
  main?: string;
  minAppVersion?: string;
  iconDataUrl?: string;
  iconPath?: string;
  readme: string;
  hasReadme: boolean;
  changelog: string;
  hasChangelog: boolean;
  license: string;
  hasLicense: boolean;
  contributes: Record<string, any>;
  manifestNls: NlsLocaleMap;
  manifestRaw: Record<string, any>;
  fileCount: number;
  filesPreview: string[];
  validationErrors: string[];
  validationWarnings: string[];
}

function stripJsonc(raw: string): string {
  let out = '';
  let inStr = false;
  let escaped = false;
  let i = 0;
  while (i < raw.length) {
    const ch = raw[i];
    const next = raw[i + 1];
    if (inStr) {
      out += ch;
      if (escaped) escaped = false;
      else if (ch === '\\') escaped = true;
      else if (ch === '"') inStr = false;
      i++;
      continue;
    }
    if (ch === '"') {
      inStr = true;
      out += ch;
      i++;
      continue;
    }
    if (ch === '/' && next === '/') {
      i += 2;
      while (i < raw.length && raw[i] !== '\n') i++;
      continue;
    }
    if (ch === '/' && next === '*') {
      i += 2;
      while (i < raw.length && !(raw[i] === '*' && raw[i + 1] === '/')) i++;
      i += 2;
      continue;
    }
    out += ch;
    i++;
  }
  return out.replace(/,\s*([}\]])/g, '$1');
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function normalizeEntryPath(p: string): string {
  return p.replace(/^\.\//, '').replace(/^\/+/, '').toLowerCase();
}

function findZipEntry(zip: JSZip, candidates: string[]): JSZip.JSZipObject | null {
  const normalizedMap = new Map<string, JSZip.JSZipObject>();
  zip.forEach((relativePath, file) => {
    if (!file.dir) {
      normalizedMap.set(normalizeEntryPath(relativePath), file);
    }
  });
  for (const candidate of candidates) {
    const hit = normalizedMap.get(normalizeEntryPath(candidate));
    if (hit) return hit;
  }
  for (const candidate of candidates) {
    const target = normalizeEntryPath(candidate);
    for (const [key, entry] of normalizedMap.entries()) {
      if (key.endsWith(`/${target}`)) return entry;
    }
  }
  return null;
}

function guessMime(path: string): string {
  const lower = path.toLowerCase();
  if (lower.endsWith('.webp')) return 'image/webp';
  if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'image/jpeg';
  if (lower.endsWith('.gif')) return 'image/gif';
  return 'image/png';
}

async function extractManifestNls(zip: JSZip, stripPrefix = ''): Promise<NlsLocaleMap> {
  const nlsMap: NlsLocaleMap = {};
  const priorityMap: Record<string, number> = {};
  const entries: Array<{ path: string; entry: JSZip.JSZipObject }> = [];
  zip.forEach((rel, entry) => {
    if (!entry.dir) entries.push({ path: rel, entry });
  });

  for (const { path, entry } of entries) {
    const norm = path.replace(/\\/g, '/').replace(/^\/+/, '');
    const rel = stripPrefix && norm.startsWith(stripPrefix) ? norm.slice(stripPrefix.length) : norm;
    const cleanRel = rel.replace(/^\.\//, '').replace(/^\/+/, '');
    if (/(?:^|\/)(?:node_modules|tests?|__tests__|fixtures)\//i.test(cleanRel)) continue;

    const isRootFile = !cleanRel.includes('/');
    const baseName = cleanRel.split('/').pop() || '';
    const match = /^(?:manifest|package)\.nls(?:\.([a-z0-9_-]+))?\.jsonc?$/i.exec(baseName);
    if (!match) continue;

    const localeKey = match[1] ? match[1].toLowerCase().replace(/_/g, '-') : 'default';
    const isManifestNls = baseName.toLowerCase().startsWith('manifest.nls');
    const score = (isRootFile ? 10 : 1) + (isManifestNls ? 2 : 0);
    if ((priorityMap[localeKey] || 0) >= score) continue;

    try {
      const text = (await entry.async('string')).replace(/^\uFEFF/, '');
      const parsed = JSON.parse(stripJsonc(text));
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        const dict: Record<string, string> = {};
        for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
          if (typeof v === 'string') dict[k] = v;
          else if (v && typeof v === 'object' && typeof (v as { message?: unknown }).message === 'string') {
            dict[k] = (v as { message: string }).message;
          }
        }
        if (Object.keys(dict).length > 0) {
          nlsMap[localeKey] = dict;
          priorityMap[localeKey] = score;
        }
      }
    } catch {
      // Ignore malformed optional nls bundle during client preview
    }
  }

  return nlsMap;
}

export async function parseMsxtArchive(file: File): Promise<ParsedMsxtPackage> {
  const validationErrors: string[] = [];
  const validationWarnings: string[] = [];

  if (file.size > MAX_PACKAGE_BYTES) {
    validationErrors.push(`Archive size (${formatBytes(file.size)}) exceeds the 50 MB Marketplace limit.`);
  }

  const zip = await JSZip.loadAsync(file);
  const allFiles: string[] = [];
  zip.forEach((rel, entry) => {
    if (!entry.dir) {
      allFiles.push(rel);
      if (rel.includes('..') || rel.startsWith('/') || rel.startsWith('\\')) {
        validationErrors.push(`Unsafe archive path detected: "${rel}".`);
      }
    }
  });

  if (allFiles.length > 5000) {
    validationErrors.push(`Archive contains ${allFiles.length} entries (maximum 5,000 allowed).`);
  }

  const manifestEntry = findZipEntry(zip, ['manifest.json', 'manifest.jsonc']);
  if (!manifestEntry) {
    throw new Error('Archive does not contain manifest.json or manifest.jsonc at root.');
  }

  const manifestNormPath = manifestEntry.name.replace(/\\/g, '/').replace(/^\/+/, '');
  const manifestParts = manifestNormPath.split('/');
  const stripPrefix = manifestParts.length === 2 ? `${manifestParts[0]}/` : '';

  const manifestText = (await manifestEntry.async('string')).replace(/^\uFEFF/, '');
  let manifest: Record<string, any>;
  try {
    manifest = JSON.parse(stripJsonc(manifestText));
  } catch (err: any) {
    throw new Error(`Invalid manifest JSON: ${err?.message || 'parse error'}`);
  }

  const manifestNls = await extractManifestNls(zip, stripPrefix);

  const id = typeof manifest.id === 'string' ? manifest.id.trim().toLowerCase() : '';
  const rawName = typeof manifest.name === 'string' ? manifest.name.trim() : '';
  const rawDescription = typeof manifest.description === 'string' ? manifest.description : '';
  const version = typeof manifest.version === 'string' ? manifest.version.trim() : '';
  const publisher =
    typeof manifest.publisher === 'string' && manifest.publisher.trim()
      ? manifest.publisher.trim().toLowerCase()
      : id.includes('.')
        ? id.split('.')[0]
        : '';

  const segments = id.split('.');
  if (!id || segments.length < 1 || segments.length > 3 || !segments.every((s) => SEGMENT_RE.test(s) && s.length <= 64)) {
    validationErrors.push('manifest.id must be 1–3 dot-separated lowercase alphanumeric/hyphen segments (e.g. "language-support.cpp" or "code-runner").');
  }
  if (!rawName) {
    validationErrors.push('manifest.name is required.');
  }
  if (!version || !semver.valid(version)) {
    validationErrors.push('manifest.version must be a valid SemVer string (for example 1.0.0).');
  }
  if (!publisher) {
    validationWarnings.push('manifest.publisher is not set; your publisher namespace will be applied.');
  }
  if (/%[^%\s]+%/.test(JSON.stringify(manifest)) && Object.keys(manifestNls).length === 0) {
    validationWarnings.push(
      'manifest.json contains %key% NLS placeholders, but no manifest.nls.json was found inside this .msxt archive. Update @monostudio/msce and repackage so localized names and descriptions are bundled.',
    );
  }

  const rawContributes: Record<string, any> =
    manifest.contributes && typeof manifest.contributes === 'object' ? { ...manifest.contributes } : {};

  // Inline external contributes.configuration & contributes.languages files for preview
  if (typeof rawContributes.configuration === 'string') {
    const cfgEntry = findZipEntry(zip, [
      stripPrefix ? `${stripPrefix}${rawContributes.configuration.replace(/^\.\//, '')}` : '',
      rawContributes.configuration,
    ].filter(Boolean));
    if (cfgEntry) {
      try {
        rawContributes.configuration = JSON.parse(stripJsonc((await cfgEntry.async('string')).replace(/^\uFEFF/, '')));
      } catch {
        /* ignore malformed configuration file */
      }
    }
  }
  if (typeof rawContributes.languages === 'string') {
    const langEntry = findZipEntry(zip, [
      stripPrefix ? `${stripPrefix}${rawContributes.languages.replace(/^\.\//, '')}` : '',
      rawContributes.languages,
    ].filter(Boolean));
    if (langEntry) {
      try {
        rawContributes.languages = JSON.parse(stripJsonc((await langEntry.async('string')).replace(/^\uFEFF/, '')));
      } catch {
        /* ignore malformed languages file */
      }
    }
  }

  const previewLocale = typeof navigator !== 'undefined' && navigator.language ? navigator.language : 'en';
  const resolvedName = resolveNlsString(rawName || id || file.name, manifestNls, previewLocale, id);
  const resolvedDescription = resolveNlsString(rawDescription, manifestNls, previewLocale, id);
  const resolvedContributes = resolveNlsDeep(rawContributes, manifestNls, previewLocale, id);

  const readmeCandidates = [
    typeof manifest.readme === 'string' ? manifest.readme : '',
    'README.md',
    'readme.md',
    'README.txt',
  ].filter(Boolean);
  const readmeEntry = findZipEntry(zip, readmeCandidates);
  const readme = readmeEntry ? await readmeEntry.async('string') : '';
  if (!readme.trim()) {
    validationWarnings.push('No README.md found inside the package.');
  }

  const changelogCandidates = [
    typeof manifest.changelog === 'string' ? manifest.changelog : '',
    'CHANGELOG.md',
    'changelog.md',
    'CHANGELOG.txt',
  ].filter(Boolean);
  const changelogEntry = findZipEntry(zip, changelogCandidates);
  const changelog = changelogEntry ? await changelogEntry.async('string') : '';

  const licenseCandidates = [
    typeof manifest.license === 'string' && /\.(md|txt)$/i.test(manifest.license) ? manifest.license : '',
    'LICENSE',
    'LICENSE.md',
    'LICENSE.txt',
    'license',
    'license.txt',
  ].filter(Boolean);
  const licenseEntry = findZipEntry(zip, licenseCandidates);
  let license = licenseEntry ? await licenseEntry.async('string') : '';
  if (!license && typeof manifest.license === 'string' && manifest.license.trim()) {
    license = `License: ${manifest.license.trim()}`;
  }

  let iconDataUrl: string | undefined;
  let iconPath: string | undefined;
  const rawIcon =
    typeof manifest.icon === 'string'
      ? manifest.icon
      : typeof manifest.icon === 'object' && manifest.icon
        ? manifest.icon.default || manifest.icon.dark || manifest.icon.light
        : undefined;

  if (typeof rawIcon === 'string' && rawIcon.trim()) {
    iconPath = rawIcon.trim();
    if (iconPath.toLowerCase().endsWith('.svg')) {
      validationErrors.push('SVG extension icons are rejected for security. Please use a PNG, WebP, or JPG icon.');
    } else {
      const iconEntry = findZipEntry(zip, [iconPath]);
      if (iconEntry) {
        const b64 = await iconEntry.async('base64');
        iconDataUrl = `data:${guessMime(iconPath)};base64,${b64}`;
      } else {
        validationWarnings.push(`Referenced icon asset "${iconPath}" was not found inside the archive.`);
      }
    }
  }

  const minAppVersion =
    typeof manifest.minAppVersion === 'string'
      ? manifest.minAppVersion.trim()
      : typeof manifest.engines?.mscode === 'string'
        ? manifest.engines.mscode.trim()
        : undefined;

  return {
    file,
    fileName: file.name,
    sizeBytes: file.size,
    sizeFormatted: formatBytes(file.size),
    id,
    name: resolvedName || id || file.name,
    publisher,
    version: version || '0.0.0',
    description: resolvedDescription,
    category: typeof manifest.category === 'string' && manifest.category.trim() ? manifest.category.trim() : 'Other',
    tags: Array.isArray(manifest.tags) ? manifest.tags.map(String) : [],
    activates: Array.isArray(manifest.activates) ? manifest.activates.map(String) : [],
    main: typeof manifest.main === 'string' ? manifest.main : undefined,
    minAppVersion,
    iconDataUrl,
    iconPath,
    readme,
    hasReadme: Boolean(readme.trim()),
    changelog,
    hasChangelog: Boolean(changelog.trim()),
    license,
    hasLicense: Boolean(license.trim()),
    contributes: resolvedContributes,
    manifestNls,
    manifestRaw: manifest,
    fileCount: allFiles.length,
    filesPreview: allFiles.slice(0, 60),
    validationErrors,
    validationWarnings,
  };
}
