import fs from 'node:fs';
import path from 'node:path';
import esbuild from 'esbuild';
import archiver from 'archiver';
import { c, log } from './logger.js';

const HOST_EXTERNALS = [
  '@mscode/api',
  '@mscode/ui',
  'mscode',
  'react',
  'react-dom',
  'react-dom/client',
  'react/jsx-runtime',
  'react/jsx-dev-runtime',
];

export const FORBIDDEN_NODE_BUILTINS = [
  'fs',
  'node:fs',
  'fs/promises',
  'node:fs/promises',
  'child_process',
  'node:child_process',
  'net',
  'node:net',
  'tls',
  'node:tls',
  'dgram',
  'node:dgram',
  'cluster',
  'node:cluster',
  'worker_threads',
  'node:worker_threads',
];

/**
 * Strip single-line comments, block comments, and trailing commas from JSONC
 * without corrupting string literals (such as URLs containing `//`).
 */
export function stripJsonComments(input) {
  let out = '';
  let inString = false;
  let quote = '"';
  let escaped = false;
  let i = 0;

  while (i < input.length) {
    const ch = input[i];
    const next = input[i + 1];

    if (inString) {
      out += ch;
      if (escaped) {
        escaped = false;
      } else if (ch === '\\') {
        escaped = true;
      } else if (ch === quote) {
        inString = false;
      }
      i++;
      continue;
    }

    if (ch === '"' || ch === "'") {
      inString = true;
      quote = ch;
      out += ch;
      i++;
      continue;
    }

    if (ch === '/' && next === '/') {
      i += 2;
      while (i < input.length && input[i] !== '\n') i++;
      continue;
    }

    if (ch === '/' && next === '*') {
      i += 2;
      while (i < input.length && !(input[i] === '*' && input[i + 1] === '/')) i++;
      i += 2;
      continue;
    }

    out += ch;
    i++;
  }

  // Strip trailing commas outside strings
  let cleaned = '';
  inString = false;
  escaped = false;
  for (let j = 0; j < out.length; j++) {
    const ch = out[j];
    if (inString) {
      cleaned += ch;
      if (escaped) escaped = false;
      else if (ch === '\\') escaped = true;
      else if (ch === quote) inString = false;
      continue;
    }
    if (ch === '"' || ch === "'") {
      inString = true;
      quote = ch;
      cleaned += ch;
      continue;
    }
    if (ch === ',') {
      let k = j + 1;
      while (k < out.length && /\s/.test(out[k])) k++;
      if (out[k] === '}' || out[k] === ']') {
        continue;
      }
    }
    cleaned += ch;
  }

  return cleaned;
}

export function readJsoncFile(filePath) {
  const raw = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(stripJsonComments(raw));
}

export function findManifestPath(cwd) {
  const jsonPath = path.join(cwd, 'manifest.json');
  if (fs.existsSync(jsonPath)) return jsonPath;
  const jsoncPath = path.join(cwd, 'manifest.jsonc');
  if (fs.existsSync(jsoncPath)) return jsoncPath;
  return null;
}

export function readPackageConfig(cwd) {
  const pkgPath = path.join(cwd, 'package.json');
  if (!fs.existsSync(pkgPath)) return {};
  try {
    return JSON.parse(fs.readFileSync(pkgPath, 'utf-8'));
  } catch {
    return {};
  }
}

function toPosixRelative(cwd, absPath) {
  return path.relative(cwd, absPath).split(path.sep).join('/');
}

function safeResolveInside(cwd, relPath) {
  if (!relPath || typeof relPath !== 'string') return null;
  if (/^https?:\/\//i.test(relPath) || relPath.startsWith('data:')) return null;
  const resolved = path.resolve(cwd, relPath);
  const rel = path.relative(cwd, resolved);
  if (rel.startsWith('..') || path.isAbsolute(rel)) return null;
  return resolved;
}

function collectDirectoryFiles(cwd, dirAbs, fileSet) {
  if (!fs.existsSync(dirAbs)) return;
  const entries = fs.readdirSync(dirAbs, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name === 'node_modules' || entry.name === '.git' || entry.name === '.DS_Store') continue;
    const full = path.join(dirAbs, entry.name);
    if (entry.isDirectory()) {
      collectDirectoryFiles(cwd, full, fileSet);
    } else if (entry.isFile()) {
      fileSet.add(toPosixRelative(cwd, full));
    }
  }
}

function addFileIfExists(cwd, relPath, fileSet) {
  const abs = safeResolveInside(cwd, relPath);
  if (!abs || !fs.existsSync(abs)) return null;
  const stat = fs.statSync(abs);
  if (stat.isDirectory()) {
    collectDirectoryFiles(cwd, abs, fileSet);
  } else if (stat.isFile()) {
    fileSet.add(toPosixRelative(cwd, abs));
  }
  return abs;
}

function traceIconThemeAssets(cwd, themeAbs, fileSet) {
  if (!themeAbs || !fs.existsSync(themeAbs)) return;
  const themeDir = path.dirname(themeAbs);
  try {
    const data = readJsoncFile(themeAbs);

    // Standard VS Code / MS Code icon theme: iconDefinitions[*].iconPath & fonts[*].src[*].path
    if (data.iconDefinitions && typeof data.iconDefinitions === 'object') {
      for (const def of Object.values(data.iconDefinitions)) {
        if (def && typeof def === 'object') {
          if (typeof def.iconPath === 'string') {
            addFileIfExists(cwd, path.relative(cwd, path.resolve(themeDir, def.iconPath)), fileSet);
          }
          if (typeof def.svgPath === 'string') {
            addFileIfExists(cwd, path.relative(cwd, path.resolve(themeDir, def.svgPath)), fileSet);
          }
        }
      }
    }

    if (Array.isArray(data.fonts)) {
      for (const font of data.fonts) {
        if (Array.isArray(font?.src)) {
          for (const srcItem of font.src) {
            if (typeof srcItem?.path === 'string') {
              addFileIfExists(cwd, path.relative(cwd, path.resolve(themeDir, srcItem.path)), fileSet);
            }
          }
        }
      }
    }

    // Legacy themeMap format (e.g. templates/icon-theme/data/icon-theme.json)
    if (data.themeMap && typeof data.themeMap === 'object') {
      const scanValues = (obj) => {
        for (const val of Object.values(obj)) {
          if (typeof val === 'string' && /\.(svg|png|webp|jpg|jpeg|gif|woff2?|ttf|otf)$/i.test(val)) {
            addFileIfExists(cwd, path.relative(cwd, path.resolve(themeDir, val)), fileSet) ||
              addFileIfExists(cwd, val, fileSet);
          } else if (val && typeof val === 'object') {
            scanValues(val);
          }
        }
      };
      scanValues(data.themeMap);
    }
  } catch {
    // Ignore malformed theme files here; validator reports errors separately
  }
}

/**
 * Execute declarative `package.json -> msce.copy` rules.
 */
export function runDeclarativeCopies(cwd, msceConfig, quiet = false) {
  const copied = [];
  const rules = Array.isArray(msceConfig?.copy) ? msceConfig.copy : [];

  for (const rule of rules) {
    if (!rule || typeof rule.from !== 'string' || typeof rule.to !== 'string') continue;
    const fromAbs = path.resolve(cwd, rule.from);
    const toAbs = path.resolve(cwd, rule.to);

    if (!fs.existsSync(fromAbs)) {
      throw new Error(`msce.copy source path not found: ${rule.from}`);
    }

    const fromStat = fs.statSync(fromAbs);
    if (fromStat.isFile()) {
      fs.mkdirSync(path.dirname(toAbs), { recursive: true });
      fs.copyFileSync(fromAbs, toAbs);
      copied.push(toPosixRelative(cwd, toAbs));
      continue;
    }

    fs.mkdirSync(toAbs, { recursive: true });
    if (Array.isArray(rule.files) && rule.files.length > 0) {
      for (const fileName of rule.files) {
        const srcFile = path.join(fromAbs, fileName);
        if (!fs.existsSync(srcFile)) {
          throw new Error(`msce.copy file not found: ${path.join(rule.from, fileName)}`);
        }
        const destFile = path.join(toAbs, fileName);
        fs.mkdirSync(path.dirname(destFile), { recursive: true });
        fs.copyFileSync(srcFile, destFile);
        copied.push(toPosixRelative(cwd, destFile));
      }
    } else {
      const copyRecursive = (srcDir, destDir) => {
        fs.mkdirSync(destDir, { recursive: true });
        for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
          const s = path.join(srcDir, entry.name);
          const d = path.join(destDir, entry.name);
          if (entry.isDirectory()) copyRecursive(s, d);
          else if (entry.isFile()) {
            fs.copyFileSync(s, d);
            copied.push(toPosixRelative(cwd, d));
          }
        }
      };
      copyRecursive(fromAbs, toAbs);
    }
  }

  if (copied.length > 0 && !quiet) {
    log.info(`Copied ${copied.length} declarative asset file(s)`);
  }

  return copied;
}

export function validateExtensionProject(cwd) {
  const errors = [];
  const warnings = [];
  const manifestPath = findManifestPath(cwd);

  if (!manifestPath) {
    return {
      valid: false,
      manifest: null,
      manifestPath: null,
      errors: ['Missing manifest.json (or manifest.jsonc) in project root.'],
      warnings,
    };
  }

  let manifest;
  try {
    manifest = readJsoncFile(manifestPath);
  } catch (err) {
    return {
      valid: false,
      manifest: null,
      manifestPath,
      errors: [`Invalid JSON/JSONC in ${path.basename(manifestPath)}: ${err.message}`],
      warnings,
    };
  }

  const SEGMENT_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
  const SEMVER_RE = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?(?:\+[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?$/;

  if (!manifest.id || typeof manifest.id !== 'string') {
    errors.push('manifest.id is required and must be a string.');
  } else {
    const cleanId = manifest.id.trim().toLowerCase();
    const segments = cleanId.split('.');
    if (segments.length < 1 || segments.length > 3 || !segments.every((s) => SEGMENT_RE.test(s) && s.length <= 64)) {
      errors.push(
        `manifest.id "${manifest.id}" must consist of 1–3 dot-separated lowercase alphanumeric/hyphen segments (e.g. "code-runner" or "language-support.cpp").`,
      );
    }
  }

  if (!manifest.name || typeof manifest.name !== 'string') {
    errors.push('manifest.name is required.');
  }

  if (!manifest.version || typeof manifest.version !== 'string') {
    errors.push('manifest.version is required.');
  } else if (!SEMVER_RE.test(manifest.version.trim())) {
    errors.push(`manifest.version "${manifest.version}" must be a valid SemVer string (e.g. 1.0.0).`);
  }

  const manifestJsonStr = JSON.stringify(manifest);
  if (/%[^%\s]+%/.test(manifestJsonStr)) {
    const hasNls = fs.existsSync(path.join(cwd, 'manifest.nls.json')) || fs.existsSync(path.join(cwd, 'manifest.nls.jsonc'));
    if (!hasNls) {
      warnings.push('manifest contains %key% NLS placeholders, but no manifest.nls.json file was found in the project root.');
    }
  }

  const rawIcon = typeof manifest.icon === 'string' ? manifest.icon : manifest.icon?.default || manifest.icon?.dark || manifest.icon?.light;
  if (rawIcon && typeof rawIcon === 'string') {
    if (rawIcon.toLowerCase().endsWith('.svg')) {
      errors.push(`manifest.icon "${rawIcon}" uses SVG, which is rejected by the Marketplace for security. Use PNG, WebP, or JPG.`);
    } else if (!safeResolveInside(cwd, rawIcon)) {
      errors.push(`manifest.icon "${rawIcon}" resolves outside the project directory.`);
    } else if (!fs.existsSync(path.resolve(cwd, rawIcon))) {
      warnings.push(`manifest.icon "${rawIcon}" was not found on disk.`);
    }
  }

  if (manifest.source) {
    const srcAbs = safeResolveInside(cwd, manifest.source);
    if (!srcAbs || !fs.existsSync(srcAbs)) {
      errors.push(`manifest.source "${manifest.source}" does not exist.`);
    } else {
      // Lightweight sandbox check for Node-only builtins
      const srcCode = fs.readFileSync(srcAbs, 'utf-8');
      for (const builtin of FORBIDDEN_NODE_BUILTINS) {
        const importRe = new RegExp(`(?:from|require\\()\\s*['"]${builtin.replace('/', '\\/')}['"]`);
        if (importRe.test(srcCode)) {
          warnings.push(
            `Source "${manifest.source}" imports Node builtin "${builtin}", which is unavailable inside the MS Code browser sandbox. Use @mscode/api (mscode.fs / mscode.terminalSwitch) instead.`,
          );
        }
      }
    }
  }

  const validateStylePath = (stylePath, fieldName) => {
    if (typeof stylePath !== 'string' || !stylePath.trim()) {
      errors.push(`${fieldName} must be a non-empty relative path string.`);
      return;
    }
    const abs = safeResolveInside(cwd, stylePath);
    if (!abs) {
      errors.push(`${fieldName} "${stylePath}" resolves outside the project directory.`);
      return;
    }
    if (!manifest.source && !fs.existsSync(abs)) {
      errors.push(`${fieldName} "${stylePath}" does not exist.`);
    }
  };

  if (manifest.style !== undefined) {
    validateStylePath(manifest.style, 'manifest.style');
  }
  if (manifest.styles !== undefined) {
    if (!Array.isArray(manifest.styles)) {
      errors.push('manifest.styles must be an array of relative CSS file paths.');
    } else {
      for (const s of manifest.styles) {
        validateStylePath(s, 'manifest.styles[]');
      }
    }
  }

  const contributes = manifest.contributes || {};
  const checkContributionPaths = (list, fieldName) => {
    if (!Array.isArray(list)) return;
    for (const item of list) {
      const p = typeof item === 'string' ? item : item?.path;
      if (!p || typeof p !== 'string') continue;
      const abs = safeResolveInside(cwd, p);
      if (!abs || !fs.existsSync(abs)) {
        errors.push(`contributes.${fieldName} path "${p}" does not exist.`);
      }
    }
  };

  checkContributionPaths(contributes.themes, 'themes');
  checkContributionPaths(contributes.iconThemes, 'iconThemes');
  checkContributionPaths(contributes.productIconThemes, 'productIconThemes');
  checkContributionPaths(contributes.snippets, 'snippets');
  checkContributionPaths(contributes.grammars, 'grammars');

  if (Array.isArray(contributes.localizations)) {
    for (const loc of contributes.localizations) {
      if (Array.isArray(loc?.translations)) {
        checkContributionPaths(loc.translations, 'localizations.translations');
      }
    }
  }

  if (typeof contributes.configuration === 'string') {
    const cfgAbs = safeResolveInside(cwd, contributes.configuration);
    if (!cfgAbs || !fs.existsSync(cfgAbs)) {
      errors.push(`contributes.configuration path "${contributes.configuration}" does not exist.`);
    }
  }

  if (Array.isArray(contributes.debuggers)) {
    for (const dbg of contributes.debuggers) {
      if (!dbg || typeof dbg !== 'object') continue;
      const programCandidates = [
        { pathVal: dbg.program, field: 'debuggers.program' },
        { pathVal: dbg.linux?.program, field: 'debuggers.linux.program' },
        { pathVal: dbg.osx?.program, field: 'debuggers.osx.program' },
        { pathVal: dbg.windows?.program, field: 'debuggers.windows.program' },
      ];
      for (const { pathVal, field } of programCandidates) {
        if (typeof pathVal !== 'string') continue;
        const trimmed = pathVal.trim();
        if (!trimmed || path.isAbsolute(trimmed)) continue;
        const abs = safeResolveInside(cwd, trimmed);
        if (!abs || !fs.existsSync(abs)) {
          errors.push(`contributes.${field} path "${trimmed}" does not exist.`);
        }
      }
    }
  }

  return {
    valid: errors.length === 0,
    manifest,
    manifestPath,
    errors,
    warnings,
  };
}

function createEsbuildOptions(cwd, manifest, msceConfig, isDev) {
  const entryFile = path.resolve(cwd, manifest.source);
  const outRel = manifest.main || 'dist/main.js';
  const outFile = path.resolve(cwd, outRel);
  const extraExternals = Array.isArray(msceConfig?.external) ? msceConfig.external : [];
  const defaultLoaders = {
    '.png': 'dataurl',
    '.jpg': 'dataurl',
    '.jpeg': 'dataurl',
    '.gif': 'dataurl',
    '.webp': 'dataurl',
    '.svg': 'dataurl',
    '.woff': 'dataurl',
    '.woff2': 'dataurl',
    '.ttf': 'dataurl',
    '.otf': 'dataurl',
  };

  return {
    absWorkingDir: cwd,
    entryPoints: [entryFile],
    outfile: outFile,
    bundle: true,
    format: 'cjs',
    platform: msceConfig?.platform || 'browser',
    target: msceConfig?.target || ['es2020'],
    jsx: msceConfig?.jsx || 'automatic',
    metafile: true,
    minify: typeof msceConfig?.minify === 'boolean' ? msceConfig.minify : !isDev,
    sourcemap: isDev ? 'inline' : false,
    external: [...new Set([...HOST_EXTERNALS, ...extraExternals])],
    loader: {
      ...defaultLoaders,
      ...(msceConfig?.loader || {}),
    },
    define: {
      'process.env.NODE_ENV': JSON.stringify(isDev ? 'development' : 'production'),
      ...(msceConfig?.define || {}),
    },
    logLevel: 'silent',
  };
}

function getCompanionCssRelPath(mainRel) {
  if (typeof mainRel !== 'string' || !mainRel.trim()) return null;
  const candidate = mainRel.replace(/\.(?:[mc]?js|jsx)$/i, '.css');
  return candidate !== mainRel ? candidate : null;
}

export function collectFilesForArchive(cwd, manifest, msceConfig, copiedFiles, extraEmittedFiles = []) {
  const fileSet = new Set();

  // Root metadata / docs / license / icon
  for (const field of ['icon', 'readme', 'changelog', 'license']) {
    if (typeof manifest[field] === 'string') {
      addFileIfExists(cwd, manifest[field], fileSet);
    }
  }

  // Standard optional docs
  for (const fallbackDoc of ['README.md', 'CHANGELOG.md', 'LICENSE.txt', 'LICENSE']) {
    addFileIfExists(cwd, fallbackDoc, fileSet);
  }

  // NLS files: manifest.nls.json, manifest.nls.<lang>.json(c)
  for (const entry of fs.readdirSync(cwd)) {
    if (/^manifest\.nls(\.[a-zA-Z0-9-]+)?\.jsonc?$/i.test(entry)) {
      addFileIfExists(cwd, entry, fileSet);
    }
  }

  // l10n bundle folder
  if (typeof manifest.l10n === 'string') {
    addFileIfExists(cwd, manifest.l10n, fileSet);
  } else if (fs.existsSync(path.join(cwd, 'l10n'))) {
    addFileIfExists(cwd, 'l10n', fileSet);
  }

  // Built main entry point + companion CSS + any CSS files inside output dir + declared manifest styles
  if (typeof manifest.main === 'string') {
    addFileIfExists(cwd, manifest.main, fileSet);
    const companionCss = getCompanionCssRelPath(manifest.main);
    if (companionCss) {
      addFileIfExists(cwd, companionCss, fileSet);
    }
    const mainDirAbs = safeResolveInside(cwd, path.dirname(manifest.main));
    if (mainDirAbs && fs.existsSync(mainDirAbs) && fs.statSync(mainDirAbs).isDirectory()) {
      for (const entry of fs.readdirSync(mainDirAbs, { withFileTypes: true })) {
        if (entry.isFile() && entry.name.toLowerCase().endsWith('.css')) {
          fileSet.add(toPosixRelative(cwd, path.join(mainDirAbs, entry.name)));
        }
      }
    }
  }

  if (typeof manifest.style === 'string') {
    addFileIfExists(cwd, manifest.style, fileSet);
  }
  if (Array.isArray(manifest.styles)) {
    for (const styleEntry of manifest.styles) {
      if (typeof styleEntry === 'string') addFileIfExists(cwd, styleEntry, fileSet);
    }
  }

  // Extra esbuild-emitted assets (e.g. bundled CSS files)
  for (const rel of extraEmittedFiles) {
    addFileIfExists(cwd, rel, fileSet);
  }

  // Declarative copied files
  for (const rel of copiedFiles) {
    addFileIfExists(cwd, rel, fileSet);
  }

  // Extra declarative msce.files entries
  if (Array.isArray(msceConfig?.files)) {
    for (const f of msceConfig.files) {
      if (typeof f === 'string') addFileIfExists(cwd, f, fileSet);
    }
  }

  // Contributions
  const contributes = manifest.contributes || {};

  if (typeof contributes.configuration === 'string') {
    addFileIfExists(cwd, contributes.configuration, fileSet);
  }

  const addPathEntries = (list, traceAssets = false) => {
    if (!Array.isArray(list)) return;
    for (const item of list) {
      const p = typeof item === 'string' ? item : item?.path;
      if (!p || typeof p !== 'string') continue;
      const abs = addFileIfExists(cwd, p, fileSet);
      if (traceAssets && abs) {
        traceIconThemeAssets(cwd, abs, fileSet);
      }
    }
  };

  addPathEntries(contributes.themes, false);
  addPathEntries(contributes.iconThemes, true);
  addPathEntries(contributes.productIconThemes, true);
  addPathEntries(contributes.snippets, false);
  addPathEntries(contributes.grammars, false);

  if (Array.isArray(contributes.languages)) {
    for (const lang of contributes.languages) {
      if (typeof lang?.configuration === 'string') {
        addFileIfExists(cwd, lang.configuration, fileSet);
      }
    }
  }

  // Adapter bundle folder (if present)
  if (fs.existsSync(path.join(cwd, 'adapters'))) {
    addFileIfExists(cwd, 'adapters', fileSet);
  }

  if (Array.isArray(contributes.debuggers)) {
    for (const dbg of contributes.debuggers) {
      if (!dbg || typeof dbg !== 'object') continue;
      for (const prog of [dbg.program, dbg.linux?.program, dbg.osx?.program, dbg.windows?.program]) {
        if (typeof prog !== 'string') continue;
        const trimmed = prog.trim();
        if (!trimmed || path.isAbsolute(trimmed)) continue;
        addFileIfExists(cwd, trimmed, fileSet);
      }
    }
  }

  if (Array.isArray(contributes.localizations)) {
    for (const loc of contributes.localizations) {
      if (Array.isArray(loc?.translations)) {
        addPathEntries(loc.translations, false);
      }
    }
  }

  // Never include raw manifest.json/jsonc from disk — we write the cleaned manifest.json directly
  fileSet.delete('manifest.json');
  fileSet.delete('manifest.jsonc');

  return Array.from(fileSet).sort();
}

export async function buildExtension({
  cwd = process.cwd(),
  isPackageMode = false,
  isDev = false,
  outPath,
  quiet = false,
} = {}) {
  const report = validateExtensionProject(cwd);
  if (!quiet && report.warnings.length > 0) {
    for (const w of report.warnings) console.warn(c.yellow(`  ⚠ ${w}`));
  }
  if (!report.valid) {
    throw new Error(`Manifest validation failed:\n  - ${report.errors.join('\n  - ')}`);
  }

  const { manifest } = report;
  const pkgJson = readPackageConfig(cwd);
  const msceConfig = pkgJson.msce || {};

  // 1. Compile source bundle via esbuild (if manifest.source is declared)
  let outFile = null;
  const emittedCssFiles = [];
  if (manifest.source) {
    const esbuildOptions = createEsbuildOptions(cwd, manifest, msceConfig, isDev);
    fs.mkdirSync(path.dirname(esbuildOptions.outfile), { recursive: true });
    const result = await esbuild.build(esbuildOptions);
    if (result.errors?.length) {
      const formatted = result.errors.map((e) => e.text).join('\n');
      throw new Error(`esbuild failed:\n${formatted}`);
    }
    outFile = esbuildOptions.outfile;
    if (!quiet) {
      log.success(`Built ${toPosixRelative(cwd, outFile)}`);
    }

    const outputs = result.metafile?.outputs ? Object.keys(result.metafile.outputs) : [];
    for (const outRel of outputs) {
      const absOut = path.resolve(cwd, outRel);
      const posixRel = toPosixRelative(cwd, absOut);
      if (posixRel.toLowerCase().endsWith('.css') && fs.existsSync(absOut)) {
        emittedCssFiles.push(posixRel);
        if (!quiet) {
          log.success(`Built ${posixRel}`);
        }
      }
    }
  }

  // 2. Run declarative msce.copy rules
  const copiedFiles = runDeclarativeCopies(cwd, msceConfig, quiet);

  if (!isPackageMode) {
    return {
      manifest,
      outFile,
      emittedCssFiles,
      copiedFiles,
      zipPath: null,
      filesCount: copiedFiles.length + (outFile ? 1 : 0) + emittedCssFiles.length,
    };
  }

  // 3. Package .msxt archive
  const archiveFiles = collectFilesForArchive(cwd, manifest, msceConfig, copiedFiles, emittedCssFiles);
  const packedManifest = { ...manifest };
  delete packedManifest.source;

  if (!packedManifest.style && !Array.isArray(packedManifest.styles)) {
    const companionCss = getCompanionCssRelPath(packedManifest.main);
    const detectedCss =
      emittedCssFiles[0] ||
      (companionCss && archiveFiles.includes(companionCss) ? companionCss : null);
    if (detectedCss) {
      packedManifest.style = detectedCss;
    }
  }

  const defaultZipName = `${manifest.id}-${manifest.version}.msxt`;
  const zipPath = outPath ? path.resolve(cwd, outPath) : path.resolve(cwd, defaultZipName);
  fs.mkdirSync(path.dirname(zipPath), { recursive: true });

  await new Promise((resolve, reject) => {
    const output = fs.createWriteStream(zipPath);
    const archive = archiver('zip', { zlib: { level: 9 } });

    output.on('close', resolve);
    output.on('error', reject);
    archive.on('error', reject);

    archive.pipe(output);
    archive.append(`${JSON.stringify(packedManifest, null, 2)}\n`, { name: 'manifest.json' });

    for (const rel of archiveFiles) {
      const abs = path.join(cwd, rel);
      if (fs.existsSync(abs) && fs.statSync(abs).isFile()) {
        archive.file(abs, { name: rel });
      }
    }

    archive.finalize();
  });

  if (!quiet) {
    const sizeKb = (fs.statSync(zipPath).size / 1024).toFixed(1);
    log.success(`Packaged ${path.basename(zipPath)} (${sizeKb} KB, ${archiveFiles.length + 1} files)`);
  }

  return {
    manifest: packedManifest,
    outFile,
    emittedCssFiles,
    copiedFiles,
    zipPath,
    filesCount: archiveFiles.length + 1,
  };
}

export async function watchExtension({ cwd = process.cwd(), isDev = true } = {}) {
  const report = validateExtensionProject(cwd);
  if (!report.valid) {
    throw new Error(`Manifest validation failed:\n  - ${report.errors.join('\n  - ')}`);
  }

  const { manifest } = report;
  const pkgJson = readPackageConfig(cwd);
  const msceConfig = pkgJson.msce || {};

  runDeclarativeCopies(cwd, msceConfig, false);

  if (!manifest.source) {
    log.info('This extension has no "source" entry point to compile. Watching is not required.');
    return null;
  }

  const esbuildOptions = createEsbuildOptions(cwd, manifest, msceConfig, isDev);
  fs.mkdirSync(path.dirname(esbuildOptions.outfile), { recursive: true });
  const ctx = await esbuild.context({
    ...esbuildOptions,
    plugins: [
      {
        name: 'msce-watch-logger',
        setup(build) {
          build.onEnd((result) => {
            if (result.errors.length > 0) {
              console.error(c.red(`  ✖ Build failed with ${result.errors.length} error(s)`));
            } else {
              log.success(`Rebuilt ${toPosixRelative(cwd, esbuildOptions.outfile)} at ${new Date().toLocaleTimeString()}`);
            }
          });
        },
      },
    ],
  });

  await ctx.watch();
  log.info(`Watching ${manifest.source} for changes...`);
  return ctx;
}

const DEFAULT_REGISTRY_URL = 'https://monostudio-code.vercel.app';
const MAX_PACKAGE_BYTES = 50 * 1024 * 1024;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function publishExtension({ cwd = process.cwd(), outPath, token, registryUrl } = {}) {
  const res = await buildExtension({ cwd, isPackageMode: true, isDev: false, outPath });
  const baseUrl = (registryUrl || process.env.MSCE_REGISTRY_URL || DEFAULT_REGISTRY_URL).replace(/\/+$/, '');
  const authToken = token || process.env.MSCE_TOKEN;

  if (!authToken) {
    throw new Error(
      `Packaged ${path.basename(res.zipPath)}, but no publish token was provided. Set MSCE_TOKEN or pass --token <token>.`,
    );
  }

  const stat = fs.statSync(res.zipPath);
  if (stat.size <= 0 || stat.size > MAX_PACKAGE_BYTES) {
    throw new Error(`Archive size (${(stat.size / (1024 * 1024)).toFixed(2)} MB) exceeds the 50 MB Marketplace limit.`);
  }

  // 1. Reserve version & request signed upload URL
  log.info(`Initializing signed publish for ${res.manifest.id}@${res.manifest.version}...`);
  const initRes = await fetch(`${baseUrl}/api/publish/init`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${authToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      manifestId: res.manifest.id,
      version: res.manifest.version,
      sizeBytes: stat.size,
      category: res.manifest.category || undefined,
    }),
  });
  const initJson = await initRes.json().catch(() => ({}));
  if (!initRes.ok) {
    throw new Error(`Publish init failed (${initRes.status}): ${initJson.error || initRes.statusText}`);
  }

  // 2. Direct PUT of .msxt binary to isolated incoming storage
  log.info(`Uploading ${path.basename(res.zipPath)} (${(stat.size / 1024).toFixed(1)} KB)...`);
  const payload = fs.readFileSync(res.zipPath);
  const putRes = await fetch(initJson.uploadUrl, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/octet-stream',
      'x-upsert': 'true',
    },
    body: payload,
  });
  if (!putRes.ok) {
    const putBody = await putRes.text().catch(() => '');
    throw new Error(`Signed archive upload failed (${putRes.status}): ${putBody || putRes.statusText}`);
  }

  // 3. Finalize & trigger automated validation / GitHub Release pipeline
  log.info('Dispatching automated validation & release pipeline...');
  const finRes = await fetch(`${baseUrl}/api/publish/finalize`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${authToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ uploadId: initJson.uploadId }),
  });
  const finJson = await finRes.json().catch(() => ({}));
  if (!finRes.ok) {
    throw new Error(`Publish finalize failed (${finRes.status}): ${finJson.error || finRes.statusText}`);
  }

  // 4. Poll /api/publish/status until terminal state
  log.info(`Waiting for build worker (uploadId: ${initJson.uploadId})...`);
  for (let attempt = 1; attempt <= 60; attempt++) {
    await sleep(3000);
    const stRes = await fetch(`${baseUrl}/api/publish/status?uploadId=${encodeURIComponent(initJson.uploadId)}`);
    const stJson = await stRes.json().catch(() => ({}));
    if (!stRes.ok) {
      throw new Error(`Failed to query publish status (${stRes.status}): ${stJson.error || stRes.statusText}`);
    }

    if (stJson.status === 'published') {
      log.success(`Published ${stJson.extId}@${stJson.version} (SHA-256: ${stJson.sha256 || 'verified'})`);
      log.info(`Store URL: ${baseUrl}/store/item?id=${encodeURIComponent(stJson.extId)}`);
      return { ...res, status: stJson };
    }
    if (stJson.status === 'pending_review') {
      log.success(`Uploaded ${stJson.extId}@${stJson.version} — queued for manual review.`);
      return { ...res, status: stJson };
    }
    if (stJson.status === 'rejected' || stJson.status === 'failed') {
      throw new Error(`Publish ${stJson.status}: ${stJson.rejectionReason || 'Package rejected by build pipeline.'}`);
    }
    if (attempt % 4 === 0) {
      log.info(`Still processing (${attempt * 3}s elapsed)...`);
    }
  }

  log.info(`Pipeline is still running in the background. Check status: ${baseUrl}/api/publish/status?uploadId=${initJson.uploadId}`);
  return res;
}

export async function lifecycleExtension({ action, extId, version, reason, token, registryUrl } = {}) {
  const baseUrl = (registryUrl || process.env.MSCE_REGISTRY_URL || DEFAULT_REGISTRY_URL).replace(/\/+$/, '');
  const authToken = token || process.env.MSCE_TOKEN;
  if (!authToken) {
    throw new Error(`No auth token provided. Set MSCE_TOKEN or pass --token <token>.`);
  }

  const res = await fetch(`${baseUrl}/api/extensions/lifecycle`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${authToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      action,
      extId,
      version,
      reason: reason || undefined,
    }),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(`Lifecycle "${action}" failed (${res.status}): ${json.error || res.statusText}`);
  }

  log.success(`${action.toUpperCase()} succeeded for ${json.extId}@${json.version} (status: ${json.status})`);
  return json;
}
