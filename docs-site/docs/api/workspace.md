---
title: mscode.workspace
sidebar_label: workspace
---

The [`workspace`](./typedoc/mscode/index.md#mscodeapi) namespace exposes the active workspace path, workspace folders, file search (`findFiles`), configuration storage, Workspace Trust, and document save events.

## Properties

| Property | Type | Description |
| :--- | :--- | :--- |
| `workspacePath` | `string \| null` | Active root workspace folder path (`null` when no folder is open). |
| `workspaceFolders` | `WorkspaceFolder[]` | Open workspace folder descriptors (`uri`, `name`, `index`). |
| `name` | `string \| undefined` | Display name of the open project. |
| `isTrusted` | `boolean` | Whether the current workspace has been trusted by the user. |

## Methods

### Workspace Files & Paths

- `workspace.asRelativePath(pathOrUri, includeWorkspaceFolder?)` — Converts an absolute path to a workspace-relative path.
- `workspace.findFiles(include, exclude?, maxResults?)` — Finds files matching glob patterns inside the workspace.
- `workspace.openWorkspace(path)` — Opens a folder as the active workspace.
- `workspace.requestWorkspaceTrust()` — Prompts the user to grant Workspace Trust when restricted features need approval.

```ts
const phpFiles = await mscode.workspace.findFiles('**/*.php', '**/vendor/**', 100);
```

### Settings & Configuration

- `workspace.registerConfiguration(schema)` — Registers an `IConfigurationSection` dynamically into Settings.
- `workspace.getConfiguration(section?)` — Returns a `WorkspaceConfiguration` wrapper with `get`, `has`, `inspect`, and `update`.

```ts
import * as mscode from '@mscode/api';

const cfg = mscode.workspace.getConfiguration('acme');
const port = cfg.get<number>('port', 8080);

await cfg.update('port', 9000, 'workspace');
```

:::note ConfigTarget values
`cfg.update(key, value, target?)` accepts `'global' | 'user' | 'workspace' | 'default'`.
:::

## Events

| Event | Payload | Description |
| :--- | :--- | :--- |
| `onDidChangeConfiguration` | `ConfigurationChangeEvent` | Inspect `e.affectsConfiguration('acme.port')`. |
| `onDidChangeWorkspace` | `string \| null` | Fires when the user opens or switches project folders. |
| `onDidGrantWorkspaceTrust` | `void` | Fires immediately when Workspace Trust is granted. |
| `onDidSaveTextDocument` | `string` (filePath) | Fires whenever a document is saved in Mono Editor. |

```ts
context.subscriptions.push(
  mscode.workspace.onDidChangeConfiguration((e) => {
    if (e.affectsConfiguration('acme')) {
      reloadConfig();
    }
  }),
  mscode.workspace.onDidSaveTextDocument((filePath) => {
    if (filePath.endsWith('.php')) lintFile(filePath);
  }),
);
```

## Reference

- [TypeDoc: `workspace` namespace](./typedoc/mscode/index.md#mscodeapi)
