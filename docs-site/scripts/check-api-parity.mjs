import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const docsSiteRoot = path.resolve(__dirname, '..');
const repoRoot = path.resolve(docsSiteRoot, '..', '..', '..');
const mscodeApiFile = path.join(repoRoot, 'packages/app/src/core/extensionAPI/mscode.ts');
const sdkIndexFile = path.join(repoRoot, 'packages/sdk/msce/shared/types/index.d.ts');
const typedocNsDir = path.join(docsSiteRoot, 'docs/api/typedoc/mscode/namespaces');
const docsApiDir = path.join(docsSiteRoot, 'docs/api');

const appSource = fs.readFileSync(mscodeApiFile, 'utf8');
const match = appSource.match(/export const createMSCodeAPI = \([\s\S]*?=> \(\{([\s\S]*?)\n\}\);/);
if (!match) {
  console.error('Could not parse createMSCodeAPI from mscode.ts');
  process.exit(1);
}

const runtimeModules = Array.from(match[1].matchAll(/^\s{2}([a-zA-Z0-9_]+):/gm)).map((m) => m[1]);
const sdkContent = fs.readFileSync(sdkIndexFile, 'utf8');

const expectedDocSlugs = {
  app: 'app.md',
  lsp: 'lsp.md',
  commands: 'commands.md',
  keybindings: 'keybindings.md',
  workspace: 'workspace.md',
  tasks: 'tasks.md',
  terminalSwitch: 'terminal-switch.md',
  termis: 'termis.md',
  window: 'window/index.md',
  themes: 'themes.md',
  languages: 'languages.md',
  menus: 'menus.md',
  search: 'search.md',
  mediaPlayer: 'media-player.md',
  ui: 'ui.md',
  authentication: 'authentication.md',
  git: 'git.md',
  extensions: 'extensions.md',
  fs: 'fs.md',
  analytics: 'analytics.md',
  l10n: 'l10n.md',
  debug: 'debug/overview.md',
  system: 'system.md',
  processes: 'processes.md',
  secrets: 'secrets.md',
  env: 'env.md',
};

if (!process.argv.includes('--skip-typedoc')) {
  console.log('Running TypeDoc generation...');
  execSync('npm run docs:generate --workspace=mscode-app', { cwd: repoRoot, stdio: 'inherit' });
  execSync('npm run docs:generate --workspace=@monostudio/editor', { cwd: repoRoot, stdio: 'inherit' });
}

// Repair phantom `-1` anchor suffixes emitted by typedoc-plugin-markdown when no duplicate heading exists in the file
const normalizeTypedocAnchors = (dir) => {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      normalizeTypedocAnchors(full);
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      const content = fs.readFileSync(full, 'utf8');
      const slugCounts = new Map();
      const validSlugs = new Set();
      for (const line of content.split('\n')) {
        const hm = line.match(/^#{1,6}\s+(.+?)\s*$/);
        if (!hm) continue;
        const base = hm[1]
          .replace(/`/g, '')
          .replace(/\\([<>])/g, '$1')
          .toLowerCase()
          .replace(/[^a-z0-9\s-]/g, '')
          .trim()
          .replace(/\s+/g, '-');
        const count = slugCounts.get(base) || 0;
        slugCounts.set(base, count + 1);
        validSlugs.add(count === 0 ? base : `${base}-${count}`);
      }
      const fixed = content.replace(/\(#([a-z0-9-]+)-(\d+)\)/g, (m, base, n) => {
        const fullSlug = `${base}-${n}`;
        if (!validSlugs.has(fullSlug) && validSlugs.has(base)) {
          return `(#${base})`;
        }
        return m;
      });
      if (fixed !== content) {
        fs.writeFileSync(full, fixed, 'utf8');
      }
    }
  }
};
normalizeTypedocAnchors(path.join(docsSiteRoot, 'docs/api/typedoc'));
normalizeTypedocAnchors(path.join(docsSiteRoot, 'docs/mono-editor/typedoc'));

let missing = 0;
for (const mod of runtimeModules) {
  const docFile = path.join(docsApiDir, expectedDocSlugs[mod] || `${mod}.md`);
  if (!fs.existsSync(docFile)) {
    console.error(`Missing curated API doc page for "${mod}": ${path.relative(docsSiteRoot, docFile)}`);
    missing++;
  }
  const hasSdkRef =
    sdkContent.includes(`/${mod}.d.ts`) ||
    sdkContent.includes(`/${mod}/`) ||
    (mod === 'fs' && sdkContent.includes('filesystem.d.ts'));
  if (!hasSdkRef) {
    console.error(`Missing SDK .d.ts reference for "${mod}" in index.d.ts`);
    missing++;
  }
}

if (!fs.existsSync(typedocNsDir)) {
  console.error('Missing generated typedoc namespaces directory:', typedocNsDir);
  missing++;
}

const monoEditorDocDir = path.join(docsSiteRoot, 'docs/mono-editor');
const expectedMonoEditorPages = [
  'index.md',
  'getting-started-and-react.md',
  'editor-api-and-options.md',
  'text-model-and-editing.md',
  'markers-and-decorations.md',
  'languages-and-providers.md',
  'themes-colors-and-brackets.md',
  'diff-editor.md',
  'structure-folding-virtual-text.md',
  'commands-menus-keybindings.md',
  'mobile-ux-and-widgets.md',
  'markdown-preview.md',
  'typedoc/index.md',
];
for (const rel of expectedMonoEditorPages) {
  const full = path.join(monoEditorDocDir, rel);
  if (!fs.existsSync(full)) {
    console.error(`Missing Mono Editor doc page: ${path.relative(docsSiteRoot, full)}`);
    missing++;
  }
}

if (missing > 0) {
  console.error(`API parity check failed with ${missing} issue(s).`);
  process.exit(1);
}

console.log(
  `API parity verified: all ${runtimeModules.length} runtime modules in mscode.ts and all ${expectedMonoEditorPages.length} Mono Editor doc artifacts exist.`,
);

