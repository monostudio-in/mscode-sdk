---
title: Toasts, Notifications, Pickers, Modals & Status Bar
sidebar_label: UI Feedback & Pickers
---

Engage users cleanly across mobile and desktop form factors using Mono Studio's native feedback and prompt surfaces.

## `window.toast`

Non-blocking corner notifications ([TypeDoc](../typedoc/mscode/index.md#mscodeapi)):

- `window.toast.show(message, options?)`
- `window.toast.success(message, options?)`
- `window.toast.error(message, options?)`
- `window.toast.warning(message, options?)`
- `window.toast.info(message, options?)`
- `window.toast.loading(message, options?)`
- `window.toast.dismiss(id)`

```ts
const handle = mscode.window.toast.loading('Deploying bundle...');
// Later:
handle.dismiss();
mscode.window.toast.success('Uploaded 42 KB', { duration: 3000 });
```

## `window.notification`

Persistent notifications and progress indicators ([TypeDoc](../typedoc/mscode/index.md#mscodeapi)):

- `window.notification.showInformationMessage(message, ...items)` (also `window.showInformationMessage`)
- `window.notification.showErrorMessage(message, fullMessage?)` (also `window.showErrorMessage`)
- `window.notification.withProgress(title, message)` -> `{ id, report({ message, progress }), done(finalMessage?), error(err) }`
- `window.notification.showConfirmation(title, message, actions)`
- `window.notification.dismissNotification(id)`

## Quick Pick, Input Box, Modals & File Picker

| Method | Purpose | Resolves To |
| :--- | :--- | :--- |
| `window.showQuickPick(items, options?)` | Searchable selection list (array or dynamic `(query) => QuickPickItem[]`). | `QuickPickItem \| undefined` |
| `window.showInputBox(options?)` | Single-line text prompt in Command Palette. | `string \| undefined` |
| `window.showModalDialog(options)` | Blocking dialog with custom `buttons: string[]` (`title`, `message`, `iconName?`, `checkbox?`). | Clicked button string \| `null` |
| `window.showCustomModal(options)` | Sandboxed custom modal hosting a local loopback HTTP `url` or static `html` (`srcdoc`). Requires `"ui.customModal"` permission. | `CustomModalHandle` |
| `window.showOpenDialog(options)` | Native file (`'file'`, `'multiFile'`), `'folder'`, or `'saveAs'` picker with `filters` & `requiredFiles`. | `string \| string[] \| null` |

Events: `window.onDidOpenFilePicker` and `window.onDidCloseFilePicker`.

### `window.showCustomModal(options)`

Host rich interactive UIs (such as Python Turtle/Matplotlib viewers, local preview tools, or custom HTML dialogs) inside a sandboxed modal overlay that users can toggle between floating modal and full-screen mode (their last chosen mode is remembered automatically).

1. Declare the `"ui.customModal"` permission in `manifest.json`:

```json
{
  "permissions": ["ui.customModal"]
}
```

2. Open and control the modal using the returned `CustomModalHandle`:

```ts
const modal = mscode.window.showCustomModal({
  id: 'acme.viewer',
  title: 'Live Output',
  // Either a local loopback http://127.0.0.1:<port>/... URL or static html:
  url: 'http://127.0.0.1:41234/?t=session-token',
  presentation: 'auto', // 'auto' | 'modal' | 'page'
  closeOnEscape: true,
});

modal.onDidReceiveMessage((msg) => {
  console.log('Received from iframe:', msg);
});

modal.onDidClose(({ reason }) => {
  // reason: 'user' | 'api' | 'back' | 'extension-disposed'
  console.log('Modal closed:', reason);
});

// Update title or URL live, or post structured messages:
modal.update({ title: 'Live Output — Ready' });
modal.postMessage({ type: 'ping' });
```

:::info Security & Limits
- Loopback URLs must strictly use `http://127.0.0.1:<port>/...` or `http://localhost:<port>/...` with an explicit port and no embedded credentials.
- Each extension may keep **1** active custom modal (re-opening replaces the previous one), with up to **3** total across all extensions.
- Modals are automatically closed with reason `'extension-disposed'` if the owning extension is deactivated.
:::

## `window.statusBar`

Pin live status indicators on `'left'` or `'right'` ([TypeDoc](../typedoc/mscode/index.md#mscodeapi)):

```ts
const item = mscode.window.statusBar.registerItem({
  id: 'acme.server',
  alignment: 'right',
  priority: 50,
  label: 'PHP :8000',
  icon: 'server-process',
  when: 'isWorkspaceOpen',
  onClick: () => mscode.commands.executeCommand('acme.toggleServer'),
});

item.update({ label: 'PHP Running', spin: true });
```
