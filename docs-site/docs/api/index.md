---
title: MSCodeAPI Reference Overview
sidebar_label: MSCodeAPI Overview
---

The `@mscode/api` SDK (also available via the global `mscode` object at runtime) exposes **26 runtime namespaces and services** to Mono Studio extensions.

```ts
import * as mscode from '@mscode/api';
// or destructure modules directly:
import { commands, window, workspace, languages } from '@mscode/api';
```

## All 26 Runtime Modules

| Module | Purpose | Curated Guide |
| :--- | :--- | :--- |
| `app` | Android hardware back button & app exit handling | [mscode.app](./app.md) |
| `commands` | Register & invoke Command Palette / editor commands | [mscode.commands](./commands.md) |
| `keybindings` | Register dynamic keyboard shortcuts with `when` clauses | [mscode.keybindings](./keybindings.md) |
| `workspace` | Workspace path, folders, settings & save events | [mscode.workspace](./workspace.md) |
| `menus` | Inject deep-merged items into menus & toolbars | [mscode.menus](./menus.md) |
| `extensions` | Inspect & install marketplace extensions | [mscode.extensions](./extensions.md) |
| `authentication` | GitHub OAuth session & profile access | [mscode.authentication](./authentication.md) |
| `secrets` | Per-extension scoped secret storage & change events | [mscode.secrets](./secrets.md) |
| `env` | Open external URLs & listen for Custom Tab dismissal | [mscode.env](./env.md) |
| `l10n` | String localization bundles & locale events | [mscode.l10n](./l10n.md) |
| `window` | Tabs, Editor, Terminal, Browser, Sidebar, Pickers, Toasts | [mscode.window](./window/index.md) |
| `ui` | Shared `@mscode/ui` React components (`Button`, `Collapsible`, `Modal`, etc.) | [mscode.ui](./ui.md) |
| `themes` | Color Themes, File Icon Themes, Product Icon Themes | [mscode.themes](./themes.md) |
| `languages` | Diagnostics, Snippets, Symbols & Formatters | [mscode.languages](./languages.md) |
| `lsp` | Managed Web Worker & stdio Language Servers | [mscode.lsp](./lsp.md) |
| `debug` | Debug Adapter Protocol (DAP) adapters, configs & sessions | [mscode.debug](./debug/overview.md) |
| `tasks` | Background shells & managed IDE build/run tasks | [mscode.tasks](./tasks.md) |
| `terminalSwitch` | Resolve & run commands on Android native vs Alpine `proot` | [mscode.terminalSwitch](./terminal-switch.md) |
| `termis` | Control the bottom/right/tab Termis terminal drawer | [mscode.termis](./termis.md) |
| `processes` | Spawn supervised background processes & stream stdio | [mscode.processes](./processes.md) |
| `system` | Live device RAM/CPU snapshot & memory pressure tier events | [mscode.system](./system.md) |
| `search` | Workspace text search & replace APIs | [mscode.search](./search.md) |
| `git` | Branches, status, commits, stashes, remotes & tags | [mscode.git](./git.md) |
| `fs` | Cross-platform workspace file & directory operations | [mscode.fs](./fs.md) |
| `mediaPlayer` | Built-in media player, backends & visualizers | [mscode.mediaPlayer](./media-player.md) |
| `analytics` | Opt-in local IndexedDB project activity metrics | [mscode.analytics](./analytics.md) |

## Extension Entry Lifecycle

Every extension with code exports `activate(context)` and optional `deactivate()` from its entry file (`manifest.json` -> `"main"`):

```ts
import type { ExtensionContext } from '@mscode/api';
import * as mscode from '@mscode/api';

export function activate(context: ExtensionContext) {
  const disposable = mscode.commands.registerCommand('acme.hello', () => {
    mscode.window.toast.success('Hello from Mono Studio!');
  });
  context.subscriptions.push(disposable);
}

export function deactivate() {
  // Optional teardown after subscriptions are disposed
}
```

See [ExtensionContext & Manifest](./context-and-manifest.md) or browse the generated [TypeDoc Reference](./typedoc/mscode/index.md).
