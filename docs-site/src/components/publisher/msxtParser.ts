import JSZip from 'jszip';
import semver from 'semver';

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
  iconDataUrl?: string;
  iconPath?: string;
  readme: string;
  hasReadme: boolean;
  changelog: string;
  hasChangelog: boolean;
  license: string;
  hasLicense: boolean;
  contributes: Record<string, any>;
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
  // Fallback: match by basename if nested inside a single top-level wrapper folder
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
  if (lower.endsWith('.svg')) return 'image/svg+xml';
  if (lower.endsWith('.webp')) return 'image/webp';
  if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'image/jpeg';
  if (lower.endsWith('.gif')) return 'image/gif';
  return 'image/png';
}

export async function parseMsxtArchive(file: File): Promise<ParsedMsxtPackage> {
  const zip = await JSZip.loadAsync(file);
  const allFiles: string[] = [];
  zip.forEach((rel, entry) => {
    if (!entry.dir) allFiles.push(rel);
  });

  const manifestEntry = findZipEntry(zip, ['manifest.json', 'manifest.jsonc']);
  if (!manifestEntry) {
    throw new Error('Archive does not contain manifest.json or manifest.jsonc at root.');
  }

  const manifestText = await manifestEntry.async('string');
  let manifest: Record<string, any>;
  try {
    manifest = JSON.parse(stripJsonc(manifestText));
  } catch (err: any) {
    throw new Error(`Invalid manifest JSON: ${err?.message || 'parse error'}`);
  }

  const validationErrors: string[] = [];
  const validationWarnings: string[] = [];

  const id = typeof manifest.id === 'string' ? manifest.id.trim() : '';
  const name = typeof manifest.name === 'string' ? manifest.name.trim() : '';
  const version = typeof manifest.version === 'string' ? manifest.version.trim() : '';
  const publisher =
    typeof manifest.publisher === 'string' && manifest.publisher.trim()
      ? manifest.publisher.trim()
      : id.includes('.')
        ? id.split('.')[0]
        : '';

  if (!id || !/^[a-z0-9][a-z0-9._-]*$/i.test(id)) {
    validationErrors.push('manifest.id is missing or contains invalid characters.');
  }
  if (!name) {
    validationErrors.push('manifest.name is required.');
  }
  if (!version || !semver.valid(version)) {
    validationErrors.push('manifest.version must be a valid SemVer string (for example 1.0.0).');
  }
  if (!publisher) {
    validationWarnings.push('manifest.publisher is not set; your publisher handle will be applied.');
  }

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
    const iconEntry = findZipEntry(zip, [iconPath]);
    if (iconEntry) {
      const b64 = await iconEntry.async('base64');
      iconDataUrl = `data:${guessMime(iconPath)};base64,${b64}`;
    } else {
      validationWarnings.push(`Referenced icon asset "${iconPath}" was not found inside the archive.`);
    }
  }

  return {
    file,
    fileName: file.name,
    sizeBytes: file.size,
    sizeFormatted: formatBytes(file.size),
    id,
    name: name || id || file.name,
    publisher,
    version: version || '0.0.0',
    description: typeof manifest.description === 'string' ? manifest.description : '',
    category: typeof manifest.category === 'string' && manifest.category.trim() ? manifest.category.trim() : 'Other',
    tags: Array.isArray(manifest.tags) ? manifest.tags.map(String) : [],
    activates: Array.isArray(manifest.activates) ? manifest.activates.map(String) : [],
    main: typeof manifest.main === 'string' ? manifest.main : undefined,
    iconDataUrl,
    iconPath,
    readme,
    hasReadme: Boolean(readme.trim()),
    changelog,
    hasChangelog: Boolean(changelog.trim()),
    license,
    hasLicense: Boolean(license.trim()),
    contributes: manifest.contributes && typeof manifest.contributes === 'object' ? manifest.contributes : {},
    manifestRaw: manifest,
    fileCount: allFiles.length,
    filesPreview: allFiles.slice(0, 60),
    validationErrors,
    validationWarnings,
  };
}
