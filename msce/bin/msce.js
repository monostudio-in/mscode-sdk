#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';
import { runScaffolder, syncTypesToProject } from '../lib/generator.js';
import {
  buildExtension,
  watchExtension,
  validateExtensionProject,
  publishExtension,
  lifecycleExtension,
} from '../lib/bundler.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pkg = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'package.json'), 'utf-8'));

const rawArgs = process.argv.slice(2);
const command = rawArgs[0];

function printHelp() {
  console.log(`
  Usage: msce [command] [options]

  Commands:
    (empty)                 Start interactive extension scaffolder
    build                   Compile the extension (esbuild + declarative asset copies)
    watch                   Compile and watch source files for changes
    package                 Build and bundle the extension into a .msxt archive
    validate                Validate manifest.json(c), ID grammar, SemVer, assets, and icon rules
    init                    Initialize/refresh .mscode/types in the current project
    sync-types              Sync latest Mono Studio API TypeScript definitions into .mscode/types
    publish                 Package and publish extension via signed upload pipeline
    yank <id> <version>     Yank a published version (blocks new installs)
    unyank <id> <version>   Restore a previously yanked version

  Options:
    --out <path>            Custom output path for .msxt package
    --dev                   Build without minification and with inline sourcemaps
    --local-script          Delegate to legacy .mscode/msce.js if present
    --token <token>         Registry auth token (or set MSCE_TOKEN)
    --registry <url>        Registry base URL (default: https://monostudio-code.vercel.app)
    --reason <text>         Optional reason when yanking a version
    -v, --version           Show version number
    -h, --help              Show this help menu
  `);
}

function getFlagValue(args, flag) {
  const idx = args.indexOf(flag);
  if (idx !== -1 && idx + 1 < args.length) return args[idx + 1];
  const prefix = `${flag}=`;
  const match = args.find((a) => a.startsWith(prefix));
  return match ? match.slice(prefix.length) : undefined;
}

if (rawArgs.includes('--version') || rawArgs.includes('-v')) {
  console.log(`@monostudio/msce v${pkg.version}`);
  process.exit(0);
}

if (rawArgs.includes('--help') || rawArgs.includes('-h')) {
  printHelp();
  process.exit(0);
}

const useLocalScript = rawArgs.includes('--local-script');
const cwd = process.cwd();

async function main() {
  if (!command || command === 'create' || command === 'new') {
    await runScaffolder();
    return;
  }

  if (useLocalScript) {
    const localScript = path.join(cwd, '.mscode', 'msce.js');
    if (!fs.existsSync(localScript)) {
      console.error(`\n❌ Error: --local-script specified, but '.mscode/msce.js' was not found in ${cwd}\n`);
      process.exit(1);
    }
    const forwarded = rawArgs.filter((a) => a !== '--local-script');
    const child = spawn('node', [localScript, ...forwarded], { stdio: 'inherit', cwd });
    child.on('exit', (code) => process.exit(code ?? 0));
    return;
  }

  const isDev = rawArgs.includes('--dev');
  const outPath = getFlagValue(rawArgs, '--out') || getFlagValue(rawArgs, '-o');
  const token = getFlagValue(rawArgs, '--token');
  const registryUrl = getFlagValue(rawArgs, '--registry');
  const reason = getFlagValue(rawArgs, '--reason');

  switch (command) {
    case 'build': {
      await buildExtension({ cwd, isPackageMode: false, isDev });
      break;
    }
    case 'watch': {
      await watchExtension({ cwd, isDev });
      break;
    }
    case 'package': {
      await buildExtension({ cwd, isPackageMode: true, isDev, outPath });
      break;
    }
    case 'validate': {
      const report = validateExtensionProject(cwd);
      if (report.warnings.length > 0) {
        for (const w of report.warnings) console.warn(`⚠  ${w}`);
      }
      if (!report.valid) {
        for (const e of report.errors) console.error(`❌ ${e}`);
        process.exit(1);
      }
      console.log(`✔ Validation passed for ${report.manifest.id}@${report.manifest.version}`);
      break;
    }
    case 'init':
    case 'sync-types': {
      const target = syncTypesToProject(cwd);
      console.log(`✔ Synced Mono Studio API types to ${path.relative(cwd, target) || '.mscode/types'}`);
      break;
    }
    case 'publish':
    case 'release': {
      await publishExtension({ cwd, outPath, token, registryUrl });
      break;
    }
    case 'yank':
    case 'unyank': {
      const extId = rawArgs[1];
      const version = rawArgs[2];
      if (!extId || !version || extId.startsWith('-') || version.startsWith('-')) {
        console.error(`\n❌ Usage: msce ${command} <publisher.ext-id> <version> [--reason "..."] [--token <token>]\n`);
        process.exit(1);
      }
      await lifecycleExtension({ action: command, extId, version, reason, token, registryUrl });
      break;
    }
    default: {
      console.error(`\n❌ Unknown command: "${command}"`);
      printHelp();
      process.exit(1);
    }
  }
}

main().catch((err) => {
  console.error(`\n❌ ${err instanceof Error ? err.message : String(err)}\n`);
  process.exit(1);
});
