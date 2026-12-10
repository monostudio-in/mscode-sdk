---
title: mscode.keybindings
sidebar_label: keybindings
---

The [`keybindings`](./typedoc/mscode/namespaces/keybindings.md) namespace registers dynamic keyboard shortcuts at runtime. Shortcuts registered here appear in the Keyboard Shortcuts editor where users can inspect, customize, disable, or reset them.

## Methods

### `keybindings.registerKeybinding(binding)`

Registers an [`ExtensionKeybindingInput`](./typedoc/mscode/index.md#extensionkeybindinginput) rule and returns a `Disposable`.

| Field | Type | Description |
| :--- | :--- | :--- |
| `key` | `string` | Shortcut string such as `'ctrl+shift+r'` or multi-chord `'alt+k ctrl+r'`. |
| `command` | `string` | Command ID to trigger. |
| `when` | `string` (optional) | Context Key expression (for example `'editorTextFocus'`). |
| `args` | `unknown` (optional) | Arguments forwarded to the command handler. |

```ts
import * as mscode from '@mscode/api';

export function activate(context: mscode.ExtensionContext) {
  const kb = mscode.keybindings.registerKeybinding({
    key: 'ctrl+shift+r',
    command: 'acme.runCurrentFile',
    when: 'editorTextFocus && !isReadOnly',
    args: { verbose: true },
  });

  context.subscriptions.push(kb);
}
```

### `keybindings.removeExtensionKeybindings()`

Removes all dynamic keybindings registered by the calling extension:

```ts
mscode.keybindings.removeExtensionKeybindings();
```

## Declarative vs Dynamic Keybindings

Prefer `contributes.keybindings` in `manifest.json` for static shortcuts so users see them immediately on startup before your extension JS activates. Use `mscode.keybindings.registerKeybinding` when shortcuts depend on runtime state or user configuration.

See also: [Context Keys Reference](/docs/build/context-keys) · [TypeDoc: `keybindings`](./typedoc/mscode/namespaces/keybindings.md)
