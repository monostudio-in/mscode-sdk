import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { c, log } from './logger.js';
import {
  askLanguage,
  askLicense,
  askMeta,
  askTemplate,
  templateRequiresCode,
  templateUsesReact,
} from './prompts.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const TEMPLATES_DIR = path.join(ROOT_DIR, 'templates');
const SHARED_DIR = path.join(ROOT_DIR, 'shared');
const LICENSES_DIR = path.join(ROOT_DIR, 'licenses');

const TEXT_EXTENSIONS = new Set([
  '.json',
  '.jsonc',
  '.js',
  '.ts',
  '.jsx',
  '.tsx',
  '.md',
  '.txt',
  '.svg',
  '.css',
  '.html',
]);

function copyDirRecursive(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function applyPlaceholders(content, vars) {
  let out = content;
  for (const [key, value] of Object.entries(vars)) {
    out = out.split(`{{${key}}}`).join(String(value));
  }
  return out;
}

function copyTemplateTree(srcDir, destDir, vars, language) {
  fs.mkdirSync(destDir, { recursive: true });
  const isTs = language === 'typescript';

  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);

    if (entry.isDirectory()) {
      copyTemplateTree(srcPath, destPath, vars, language);
      continue;
    }

    // Filter dual-language entry files (keep .ts/.tsx for TS, .js/.jsx for JS)
    if (entry.name.endsWith('.ts') && !entry.name.endsWith('.d.ts') && !isTs) continue;
    if (entry.name.endsWith('.tsx') && !isTs) continue;
    if (entry.name.endsWith('.js') && isTs && fs.existsSync(srcPath.replace(/\.js$/, '.ts'))) continue;
    if (entry.name.endsWith('.jsx') && isTs && fs.existsSync(srcPath.replace(/\.jsx$/, '.tsx'))) continue;

    const ext = path.extname(entry.name).toLowerCase();
    if (TEXT_EXTENSIONS.has(ext)) {
      const raw = fs.readFileSync(srcPath, 'utf-8');
      fs.writeFileSync(destPath, applyPlaceholders(raw, vars), 'utf-8');
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

/**
 * Sync strict Mono Studio API TypeScript definitions into `<projectDir>/.mscode/types`.
 */
export function syncTypesToProject(projectDir = process.cwd()) {
  const srcTypes = path.join(SHARED_DIR, 'types');
  if (!fs.existsSync(srcTypes)) {
    throw new Error(`MSCE shared types directory not found at ${srcTypes}`);
  }
  const destTypes = path.join(projectDir, '.mscode', 'types');
  if (fs.existsSync(destTypes)) {
    fs.rmSync(destTypes, { recursive: true, force: true });
  }
  copyDirRecursive(srcTypes, destTypes);
  return destTypes;
}

/**
 * Programmatic scaffolding entry point used by both the interactive CLI and automated tests.
 */
export async function scaffoldTemplateToDir({
  template,
  language = 'typescript',
  license = 'MIT',
  destDir,
  meta,
}) {
  const templateDir = path.join(TEMPLATES_DIR, template);
  if (!fs.existsSync(templateDir)) {
    throw new Error(`Unknown MSCE template: "${template}"`);
  }

  const publisher = meta.publisherName || 'mono';
  const rawSlug = meta.extId || 'my-extension';
  const fullExtId = rawSlug.includes('.') ? rawSlug : `${publisher}.${rawSlug}`;
  const cmdPrefix = rawSlug.replace(/[^a-zA-Z0-9]+/g, '');
  const extName = meta.extName || rawSlug;
  const extDesc = meta.extDesc || `Mono Studio extension: ${extName}`;
  const hasCode = templateRequiresCode(template);
  const usesReact = templateUsesReact(template);
  const langExt = language === 'typescript' ? (usesReact ? 'tsx' : 'ts') : (usesReact ? 'jsx' : 'js');

  const vars = {
    PUBLISHER: publisher,
    EXT_ID: fullExtId,
    PKG_NAME: fullExtId.replace(/\./g, '-').toLowerCase(),
    EXT_NAME: extName,
    EXT_DESC: extDesc,
    VERSION: '0.1.0',
    LICENSE: license,
    ICON_LETTER: (extName[0] || 'M').toUpperCase(),
    CMD_PREFIX: cmdPrefix || 'ext',
    LANG_EXT: langExt,
    YEAR: String(new Date().getFullYear()),
  };

  fs.mkdirSync(destDir, { recursive: true });
  copyTemplateTree(templateDir, destDir, vars, language);

  // package.json
  const sharedPkgPath = path.join(SHARED_DIR, '_package.json');
  const pkgContent = applyPlaceholders(fs.readFileSync(sharedPkgPath, 'utf-8'), vars);
  fs.writeFileSync(path.join(destDir, 'package.json'), pkgContent, 'utf-8');

  // Logo asset if referenced or assets/logo.png missing
  const logoSrc = path.join(SHARED_DIR, 'logo.png');
  const assetsLogoDest = path.join(destDir, 'assets', 'logo.png');
  if (fs.existsSync(logoSrc) && !fs.existsSync(assetsLogoDest)) {
    fs.mkdirSync(path.dirname(assetsLogoDest), { recursive: true });
    fs.copyFileSync(logoSrc, assetsLogoDest);
  }

  // License file
  const licenseSrc = path.join(LICENSES_DIR, `${license}.txt`);
  if (fs.existsSync(licenseSrc)) {
    const licText = applyPlaceholders(fs.readFileSync(licenseSrc, 'utf-8'), vars);
    fs.writeFileSync(path.join(destDir, 'LICENSE.txt'), licText, 'utf-8');
  }

  // README & CHANGELOG
  if (!fs.existsSync(path.join(destDir, 'README.md'))) {
    fs.writeFileSync(
      path.join(destDir, 'README.md'),
      `# ${extName}\n\n${extDesc}\n\n## Commands\n\n- \`npm run build\` — Bundle the extension\n- \`npm run package\` — Package into a \`.msxt\` file\n- \`npm run validate\` — Validate manifest and assets\n`,
      'utf-8',
    );
  }
  if (!fs.existsSync(path.join(destDir, 'CHANGELOG.md'))) {
    fs.writeFileSync(
      path.join(destDir, 'CHANGELOG.md'),
      `# Changelog\n\n## 0.1.0\n\n- Initial release of ${extName}.\n`,
      'utf-8',
    );
  }

  // Sync strict types + tsconfig.json for code templates
  if (hasCode) {
    syncTypesToProject(destDir);
    if (language === 'typescript' && !fs.existsSync(path.join(destDir, 'tsconfig.json'))) {
      fs.writeFileSync(
        path.join(destDir, 'tsconfig.json'),
        `${JSON.stringify(
          {
            compilerOptions: {
              target: 'ES2020',
              module: 'ESNext',
              moduleResolution: 'bundler',
              strict: true,
              noEmit: true,
              skipLibCheck: true,
              resolveJsonModule: true,
              jsx: usesReact ? 'react-jsx' : undefined,
            },
            include: ['src/**/*', '.mscode/types/**/*.d.ts'],
          },
          null,
          2,
        )}\n`,
        'utf-8',
      );
    }
  }

  return { destDir, vars };
}

export async function runScaffolder() {
  console.log(c.bold.cyan('\n  Mono Studio Code Extension Generator (msce)\n'));

  const template = await askTemplate();
  const language = templateRequiresCode(template) ? await askLanguage() : 'javascript';
  const license = await askLicense();
  const meta = await askMeta();

  const destDir = path.resolve(process.cwd(), meta.outDir);
  await scaffoldTemplateToDir({ template, language, license, destDir, meta });

  log.blank();
  log.success(`Created extension in ${c.bold(meta.outDir)}`);
  log.info(`Next steps:`);
  console.log(`    cd ${meta.outDir}`);
  console.log(`    msce package\n`);
}
