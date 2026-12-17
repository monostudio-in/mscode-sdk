---
title: mscode.processes
sidebar_label: processes
---

The `processes` namespace lets extensions spawn supervised long-running background processes (such as dev servers, LSPs, debug adapters, or build watchers), stream output, expose local ports to Mono Browser, and react to Process Manager restarts cleanly.

## Manifest Permissions

Declare the required permissions inside your extension's `manifest.json`:

- `"processes.spawn"`: Required for `processes.spawnManaged(...)`. Spawning is also gated by Mono Studio's Command Security Approval prompt and capped at **8 concurrent active processes per extension**.
- `"processes.listAll"`: Optional. Required when passing `{ ownOnly: false }` to `processes.list()` or inspecting events from other extensions/core. Commands, arguments, working directories, and environment variables belonging to other owners are automatically redacted.

```json
{
  "id": "my.devserver",
  "permissions": ["processes.spawn"]
}
```

## Methods

### `processes.spawnManaged(command, args, options)`

Spawns a supervised process on Android native (`'native'`) or Alpine Linux (`'alpine'`).

| Option | Type | Description |
| :--- | :--- | :--- |
| `name` | `string` | Display label shown in Process Manager. |
| `category` | `'LSP' \| 'DEV_SERVER' \| 'DAP' \| 'BUILD_TASK' \| 'TOOL' \| 'OTHER'` | Process group filter category. |
| `environment` | `'native' \| 'alpine'` | Runtime backend. |
| `cwd` | `string` | Optional working directory. |
| `env` | `Record<string, string>` | Environment variables (secret keys are redacted from UI/logs). |
| `ports` | `number[]` | Initial localhost ports exposed by the process. |
| `maxRamLimitMB` | `number` | Optional per-process RAM watchdog limit in MB. |
| `limitAction` | `'warn' \| 'stop'` | Action when `maxRamLimitMB` is exceeded. |
| `restart` | `'owner' \| 'generic'` | `'owner'` invokes `onRestartRequested`; `'generic'` stops & respawns cleanly. |

```ts
const proc = await mscode.processes.spawnManaged('vite', ['--port', '5173'], {
  name: 'Vite Dev Server',
  category: 'DEV_SERVER',
  environment: 'alpine',
  cwd: mscode.workspace.workspacePath ?? undefined,
  ports: [5173],
  maxRamLimitMB: 512,
  limitAction: 'warn',
  restart: 'owner',
});

proc.onRestartRequested(async () => {
  await proc.kill(false);
  // Relaunch cleanly with extension state intact
});
```

### `processes.list(filter?)`

Returns active `ProcessInfo[]`. Defaults to `{ ownOnly: true }`. Passing `{ ownOnly: false }` requires `"processes.listAll"` permission.

### `processes.kill(id, force?)`

Stops (`force = false`, `SIGTERM`) or kills (`force = true`, `SIGKILL`) a supervised process owned by your extension. Throws `PermissionError` if targeting a process owned by another extension or core.

### `processes.onDidStart(listener)` & `processes.onDidExit(listener)`

Subscribe to process lifecycle events. Scoped to your extension's own processes unless `"processes.listAll"` is granted.

## Reference

- [mscode.system API](./system.md)
- [mscode.tasks API](./tasks.md)
