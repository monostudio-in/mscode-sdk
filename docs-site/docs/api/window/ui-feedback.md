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

## Quick Pick, Input Box, Modal & File Picker

| Method | Purpose | Resolves To |
| :--- | :--- | :--- |
| `window.showQuickPick(items, options?)` | Searchable selection list (array or dynamic `(query) => QuickPickItem[]`). | `QuickPickItem \| undefined` |
| `window.showInputBox(options?)` | Single-line text prompt in Command Palette. | `string \| undefined` |
| `window.showModalDialog(options)` | Blocking dialog with custom `buttons: string[]` (`title`, `message`, `iconName?`). | Clicked button string \| `null` |
| `window.showCustomModal(options)` | Sandboxed modal or full-page sheet hosting a local loopback HTTP URL or static HTML. | `CustomModalHandle` |
| `window.showOpenDialog(options)` | Native file (`'file'`, `'multiFile'`), `'folder'`, or `'saveAs'` picker with `filters` & `requiredFiles`. | `string \| string[] \| null` |

Events: `window.onDidOpenFilePicker` and `window.onDidCloseFilePicker`.

### `window.showCustomModal(options)`

Opens a sandboxed iframe modal (or fullscreen/page sheet with an interactive Popup/Page toggle) for rich interactive viewers, localhost web servers, or preview panels. Requires `"ui.customModal"` in `manifest.json` `"permissions"`.

- **Allowed sources**: `url` must target `http://127.0.0.1:<port>/...` or `http://localhost:<port>/...` with an explicit port (`file://`, public `http/https`, private LAN IPs, and non-loopback hosts are rejected); otherwise provide static HTML via `html`.
- **Handle API (`CustomModalHandle`)**: `id`, `update(patch)`, `postMessage(data)`, `onDidReceiveMessage(cb)`, `onDidClickFooterAction(cb)`, `onDidClose(cb)` (`reason`: `'user' | 'api' | 'back' | 'extension-disposed'`), and `close()`.

```ts
const modal = mscode.window.showCustomModal({
  id: 'py.display',
  title: 'Matplotlib Output',
  presentation: 'auto',
  size: 'large',
  url: 'http://127.0.0.1:41234/viewer',
  footerActions: [{ id: 'save', label: 'Save PNG', variant: 'primary' }],
});

modal.onDidClickFooterAction((actionId) => {
  if (actionId === 'save') modal.postMessage({ type: 'save' });
});
```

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
