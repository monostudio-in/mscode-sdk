---
title: mscode.window Overview
sidebar_label: window Overview
---

The [`window`](../typedoc/mscode/index.md#mscodeapi) namespace is the workbench UI surface for Mono Studio extensions.

## Sub-Modules & Guides

| Area | APIs Covered | Guide |
| :--- | :--- | :--- |
| **Mono Browser** | `window.browser.open`, `openFile`, `registerHomeWidget`, `registerFileServerProvider` | [Mono Browser API](./browser.md) |
| **Text Editor & Tabs** | `activeTextEditor`, `openTab`, `closeTab`, `focusTab`, `registerCustomTab`, `registerPreviewer` | [Editor & Tabs API](./editor.md) |
| **Terminals & Output** | `createTerminal`, `terminals`, `activeTerminal`, `createOutputChannel` | [Terminals & Output API](./terminal.md) |
| **Sidebar, Activity Bar & Trees** | `window.activityBar`, `window.sidebar`, `createTreeView`, `window.fileDecorations` | [Sidebar, Trees & Decorations](./sidebar-and-views.md) |
| **UI Feedback & Dialogs** | `window.toast`, `window.notification`, `window.statusBar`, `showQuickPick`, `showInputBox`, `showModalDialog`, `showCustomModal`, `showOpenDialog` | [Toasts, Modals, Pickers & StatusBar](./ui-feedback.md) |

## Quick Example

```ts
import * as mscode from '@mscode/api';

export function activate(context: mscode.ExtensionContext) {
  const status = mscode.window.statusBar.registerItem({
    id: 'acme.ready',
    alignment: 'right',
    label: 'Acme Ready',
    icon: 'check',
    onClick: () => mscode.window.toast.success('Everything looks good!'),
  });

  context.subscriptions.push(status);
}
```

## Reference

- [TypeDoc: `window` namespace](../typedoc/mscode/index.md#mscodeapi)
