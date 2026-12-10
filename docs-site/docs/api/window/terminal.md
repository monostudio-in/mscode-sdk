---
title: Terminals & Output Channels
sidebar_label: Terminals & Output
---

Extensions can spawn interactive shell tabs via `window.createTerminal()` and log structured output into named Output channels via `window.createOutputChannel()`.

## Terminals

### Properties & Events

- `window.terminals` — Array of active [`Terminal`](../typedoc/mscode/index.md#terminal) instances.
- `window.activeTerminal` — Currently focused terminal (`Terminal | undefined`).
- `window.onDidOpenTerminal(handler)`
- `window.onDidCloseTerminal(handler)` — Receives `{ id: string; exitCode?: number }`.
- `window.onDidChangeActiveTerminal(handler)`

### `window.createTerminal(options?)`

Accepts either a title string or [`TerminalOptions`](../typedoc/mscode/index.md#terminaloptions) (`name`, `cwd`, `shell`, `show`):

```ts
const term = mscode.window.createTerminal({
  name: 'Dev Server',
  cwd: mscode.workspace.workspacePath ?? undefined,
  shell: 'bash',
  show: true,
});

term.show();
term.sendText('php -S 127.0.0.1:8000', true);
```

`Terminal` methods: `show(preserveFocus?)`, `hide()`, `sendText(text, addNewLine?)`, `clear()`, `dispose()`, plus `processId`, `exitStatus`, and `creationOptions`.

:::tip Smart Native vs Alpine `proot` execution
When your command requires Linux binaries on Android (for example `php`, `python3`, `clang`, `javac`, or a language server), use [`mscode.terminalSwitch`](/docs/api/terminal-switch) or [`mscode.tasks`](/docs/api/tasks) so Mono Studio selects the right backend automatically.
:::

## Output Channels

### Properties & Events

- `window.activeOutputChannel` — Name of the active channel.
- `window.outputChannels` — Names of all registered output channels.
- `window.onDidOpenOutputChannel(handler)`
- `window.onDidCloseOutputChannel(handler)`
- `window.onDidChangeActiveOutputChannel(handler)`

### `window.createOutputChannel(name)`

Returns an [`OutputChannel`](../typedoc/mscode/index.md#outputchannel) with `append()`, `appendLine()`, `clear()`, `show()`, `onDidKill()`, `clearKillHandler()`, and `dispose()`:

```ts
const channel = mscode.window.createOutputChannel('Acme Build');
channel.appendLine('Starting build pipeline...');
channel.show();

channel.onDidKill(() => {
  channel.appendLine('User requested stop.');
});
```

## Reference

- [TypeDoc: `window` namespace](../typedoc/mscode/namespaces/window/index.md)
