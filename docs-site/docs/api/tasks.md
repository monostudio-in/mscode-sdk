---
title: mscode.tasks
sidebar_label: tasks
---

The [`tasks`](./typedoc/mscode/index.md#mscodeapi) namespace executes shell commands and background build/test/linter processes across Android native (`'native'`) and Alpine Linux (`'proot'`) backends, streaming stdout/stderr directly to Output channels or custom callbacks.

## Methods

### `tasks.runInBackground(command, options?)`

Runs a command asynchronously and returns a `TaskExecution` handle (`{ command, result: Promise<{ exitCode }>, terminate() }`).

| Option | Type | Description |
| :--- | :--- | :--- |
| `cwd` | `string` | Working directory path. |
| `outputChannel` | `string` | Named Output panel channel to stream output into. |
| `execType` | `'native' \| 'proot'` | Force a specific backend. |
| `preferred` | `'native' \| 'proot'` | Preferred backend when resolving dual environments. |
| `backends` | `Array<'native' \| 'proot'>` | Allowed backends for this command. |
| `env` | `Record<string, string>` | Extra environment variables injected into the spawned command. |
| `reason` | `string` | Human-readable intent shown prominently in the Command Permission prompt. |
| `groupKey` | `string` | Logical workflow key scoped with **Allow this session** for non-critical commands. |

```ts
const task = mscode.tasks.runInBackground('composer install', {
  cwd: mscode.workspace.workspacePath ?? undefined,
  outputChannel: 'PHP Composer',
  preferred: 'proot',
  reason: 'Install Composer project dependencies',
  groupKey: 'php.composer',
});

const { exitCode } = await task.result;
```

### `tasks.execute(cmd, onData, options)`

Streams incremental output chunks directly to `onData(chunk)` without waiting for completion (also accepts `reason` and `groupKey` in `options`):

```ts
const exec = mscode.tasks.execute(
  'python3 main.py',
  (chunk) => console.log(chunk),
  {
    cwd: mscode.workspace.workspacePath ?? undefined,
    channel: 'Python Runner',
    preferred: 'proot',
    reason: 'Run Python script in Alpine Linux',
    groupKey: 'python.run',
  },
);

// Cancel anytime:
// exec.terminate();
```

## Command Permission Scoping

When a background command triggers Mono Studio's Command Security Approval modal, providing `reason` gives users clear context for why your extension needs to run the command. Providing `groupKey` groups related non-critical follow-up commands when the user chooses **Allow this session** (critical destructive operations always prompt individually).

## Reference

- [Tasks & Dual Backends Guide](/docs/build/tasks-and-terminal)
- [mscode.terminalSwitch API](./terminal-switch.md)
- [TypeDoc: `tasks` namespace](./typedoc/mscode/index.md#mscodeapi)
