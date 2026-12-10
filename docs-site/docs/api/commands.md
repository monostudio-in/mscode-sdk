---
title: mscode.commands
sidebar_label: commands
---

The [`commands`](./typedoc/mscode/namespaces/commands.md) namespace registers actions callable from the Command Palette (`Ctrl+Shift+P`), menus, keybindings, or other extensions, and executes built-in workbench or Mono Editor commands.

## Methods

### `commands.registerCommand(id, handler, meta?)`

Registers a command handler with optional UI metadata (`title`, `category`, `icon`, `shortcut`).

:::note Command Palette visibility
If you omit `title` (both here and in `manifest.json` -> `contributes.commands`), the command executes programmatically but stays hidden from the Command Palette.
:::

```ts
import * as mscode from '@mscode/api';

export function activate(context: mscode.ExtensionContext) {
  const helloCmd = mscode.commands.registerCommand(
    'acme.sayHello',
    (name = 'Developer') => {
      mscode.window.toast.info(`Hello, ${name}!`);
      return `greeted:${name}`;
    },
    {
      title: 'Say Hello',
      category: 'Acme',
      icon: 'sparkle',
    },
  );

  context.subscriptions.push(helloCmd);
}
```

### `commands.registerCommand(commandObject)`

Object-style registration combining `CommandMetadata` and `execute`:

```ts
const buildCmd = mscode.commands.registerCommand({
  id: 'acme.build',
  title: 'Build Workspace',
  category: 'Acme',
  icon: 'tools',
  execute: async (mode: 'debug' | 'release' = 'debug') => {
    await mscode.tasks.runInBackground(`npm run build:${mode}`);
  },
});
```

### `commands.executeCommand<T>(id, ...args)`

Executes any registered extension command or built-in Mono Studio / Mono Editor command and resolves to its return value:

```ts
// Format the active document via Mono Editor's built-in action
await mscode.commands.executeCommand('editor.action.formatDocument');

// Invoke another command with arguments
const status = await mscode.commands.executeCommand<string>('acme.sayHello', 'Amina');
```

## Reference

- [TypeDoc: `commands` namespace](./typedoc/mscode/namespaces/commands.md)
- [CommandMetadata interface](./typedoc/mscode/index.md#commandmetadata)
