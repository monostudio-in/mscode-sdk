---
title: mscode.terminalSwitch
sidebar_label: terminalSwitch
---

The [`terminalSwitch`](./typedoc/mscode/index.md#mscodeapi) namespace resolves and runs shell commands cleanly across Android's two execution environments:

- `'native'` — Android native Termux runtime
- `'proot'` — Isolated Alpine Linux (`proot`) container

## Methods

| Method | Signature | Description |
| :--- | :--- | :--- |
| `getDefaultBackend()` | `TerminalBackend` | Returns the user's configured default backend (`'native' \| 'proot'`). |
| `requestBackend(options?)` | `Promise<SwitchResult>` | Explicitly switches global terminal policy and ensures Alpine `proot` setup if needed. |
| `resolveBackend(options?)` | `Promise<DualResolveResult>` | Resolves a backend for a single run without changing global settings. Supports `fileExtension` session overrides and `preRunOffer`. |
| `offerFallbackOnError(options)` | `Promise<FallbackErrorResult>` | Prompts the user to retry a failed run on the alternate terminal with an optional session-only extension checkbox. |
| `getSessionOverride(ext?)` | `TerminalBackend \| null` | Returns the active session-only backend override for a file extension (e.g. `'.py'`). |
| `setSessionOverride(ext, backend)` | `void` | Stores a session-only backend override for a file extension (resets on app restart). |
| `clearSessionOverride(ext)` | `boolean` | Clears the session override for a single file extension. |
| `clearSessionOverrides()` | `void` | Clears all active per-extension session overrides. |
| `listSessionOverrides()` | `Array<{ extension: string; backend: TerminalBackend }>` | Returns a snapshot of all active per-extension session overrides. |
| `run(command, options?)` | `Promise<{ exitCode: number; backend: TerminalBackend }>` | Runs a shell command on the resolved backend with optional `cwd`, `onData`, `fileExtension`, and `preferred` backend. |

## Example

```ts
import * as mscode from '@mscode/api';

const resolved = await mscode.terminalSwitch.resolveBackend({
  fileExtension: '.py',
  backends: ['native', 'proot'],
  title: 'Python Runner',
});

if (!resolved.cancelled) {
  const execResult = await mscode.terminalSwitch.run('python3 main.py', {
    preferred: resolved.backend,
    fileExtension: '.py',
    fallbackOnError: true,
    onData: (chunk) => console.log(chunk),
  });
  console.log('Exit code:', execResult.exitCode);
}
```

Users can clear all session-only overrides anytime via Command Palette (**Terminal: Reset File-Type Terminal Overrides**).

## Reference

- [Tasks & Dual Backends Guide](/docs/build/tasks-and-terminal)
- [TypeDoc: `terminalSwitch` namespace](./typedoc/mscode/index.md#mscodeapi)
