#!/usr/bin/env node
/**
 * Compatibility shim for legacy projects that invoke `node .mscode/msce.js <cmd>`.
 * Delegates directly to the globally/locally installed `msce` CLI binary so
 * extension projects do NOT need `archiver` or `esbuild` installed locally.
 */
import { spawnSync } from 'node:child_process';

const args = process.argv.slice(2);
const result = spawnSync('msce', args, {
  stdio: 'inherit',
  shell: process.platform === 'win32',
});

if (result.error) {
  console.error('\n❌ Could not execute `msce`. Install it with: npm install -g @monostudio/msce\n');
  process.exit(1);
}

process.exit(result.status ?? 0);
