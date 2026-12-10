---
title: Commands, Keybindings & Menus
sidebar_label: Keybindings & Menus
---

Connect extension functionality to the Command Palette, hardware keyboard shortcuts, editor header toolbar buttons, and context menus.

## Step 1: Register a Command

Declare metadata in `manifest.json` so the command shows in the Command Palette before activation:

```json
{
  "activates": ["onCommand:acme.formatAll"],
  "contributes": {
    "commands": [
      {
        "id": "acme.formatAll",
        "title": "Format Current File",
        "category": "Acme Tools"
      }
    ]
  }
}
```

Then implement it in `src/extension.ts`:

```typescript
import * as mscode from '@mscode/api';

export function activate(context: mscode.ExtensionContext) {
  context.subscriptions.push(
    mscode.commands.registerCommand('acme.formatAll', () => {
      mscode.window.showInformationMessage('Formatting complete.');
    })
  );
}
```

## Step 2: Bind a Keyboard Shortcut

You can bind shortcuts declaratively in `manifest.json` **or** dynamically at runtime with `mscode.keybindings.registerKeybinding()` (added in SDK v2 so user overrides in Keybindings UI stay in sync):

<ApiExample title="Runtime Keybinding Registration" code={`import * as mscode from '@mscode/api';

export function activate(context: mscode.ExtensionContext) {
  const binding = mscode.keybindings.registerKeybinding({
    key: 'ctrl+alt+r',
    command: 'acme.formatAll',
    when: 'editorTextFocus && activeTabLangId == typescript',
  });

  context.subscriptions.push(binding);
}`} />

Notice that `removeExtensionKeybindings()` is also available if you reload bindings dynamically. For `when` expressions, inspect [Context Keys Reference](/docs/build/context-keys).

## Step 3: Add Toolbar & Context Menu Actions

Mono Studio menus support **Deep-Merge & Auto-Flattening**:

- Register an item with a single node inside `children` on `'editor/title'` → appears as a direct icon button in the editor toolbar.
- Register multiple extensions targeting the same parent anchor `id` → Mono Studio merges them automatically into a dropdown submenu!

```typescript
import * as mscode from '@mscode/api';

export function activate(context: mscode.ExtensionContext) {
  const toolbarBtn = mscode.menus.registerItem('editor/title', {
    id: 'acme.runnerGroup',
    label: 'Acme Runner',
    icon: 'play',
    children: [
      {
        id: 'acme.formatAllAction',
        label: 'Run Format',
        icon: 'zap',
        order: 10,
        when: 'editorTextFocus',
        onClick: () => mscode.commands.executeCommand('acme.formatAll'),
      },
    ],
  });

  context.subscriptions.push(toolbarBtn);
}
```

See all supported menu slot paths in [Menus Reference](/docs/build/menus-reference).
