---
title: mscode.terminalSwitch
sidebar_label: terminalSwitch
---

The [`terminalSwitch`](./typedoc/mscode/namespaces/terminalSwitch.md) namespace resolves and runs shell commands cleanly across Android's two execution environments:

- `'native'` — Android native Termux runtime
- `'proot'` — Isolated Alpine Linux (`proot`) container

## Methods

| Method | Signature | Description |
| :--- | :--- | :--- |
| `getDefaultBackend()` | `TerminalBackend` | Returns the user's configured default backend (`'native' \| 'proot'`). |
| `requestBackend(options?)` | `Promise<SwitchResult>` | Ensures a preferred backend is ready and optionally prompts/sets up Alpine `proot`. Returns `{ backend, switched, setupStarted? }`. |
| `resolveBackend(options?)` | `Promise<DualResolveResult>` | Interactive choice between available backends (`{ backend, cancelled?, stayedOnCurrent?, switched? }`). |
| `run(command, options?)` | `Promise<{ exitCode: number; backend: TerminalBackend }>` | Runs a shell command on the resolved backend with optional `cwd`, `onData`, and `preferred` backend. |

## Example

```ts
import * as mscode from '@mscode/api';

const res = await mscode.terminalSwitch.requestBackend({
  preferred: 'proot',
  fallbackOnError: true,
  title: 'Alpine Linux Required',
  message: 'LAMP / PHP-FPM runs inside Alpine Linux.',
});

if (!res.setupStarted) {
  const execResult = await mscode.terminalSwitch.run('php -v', {
    preferred: res.backend,
    onData: (chunk) => console.log(chunk),
  });
  console.log('Exit code:', execResult.exitCode);
}
```

## Reference

- [Tasks & Dual Backends Guide](/docs/build/tasks-and-terminal)
- [TypeDoc: `terminalSwitch` namespace](./typedoc/mscode/namespaces/terminalSwitch.md)
