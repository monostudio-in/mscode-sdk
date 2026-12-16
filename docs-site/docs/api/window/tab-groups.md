---
title: Editor Groups & Tab Groups API
sidebar_label: Tab Groups & Split Editors
---

Manage multi-column / multi-row split editors, pinned tabs, preview tabs, and closed-tab history through `mscode.window.tabGroups`.

## Overview

Mono Studio mirrors VS Code's `window.tabGroups` model while keeping the existing v1 `window.tabs` array API 100% backwards-compatible. Each split pane is an **Editor Group** (`TabGroup`) with its own tab strip, active tab, pinned list, preview slot, lock state, and 1-based `viewColumn`.

## API Surface

| Member | Type / Signature | Description |
| :--- | :--- | :--- |
| `window.tabGroups.all` | `readonly TabGroup[]` | All open editor groups ordered by `viewColumn`. |
| `window.tabGroups.activeTabGroup` | `TabGroup` | Currently focused editor group. |
| `window.tabGroups.onDidChangeTabGroups` | `(handler) => Disposable` | Fires when groups open, close, lock, maximize, or refocus. |
| `window.tabGroups.onDidChangeTabs` | `(handler) => Disposable` | Fires when tabs inside any group open, close, pin, or activate. |
| `window.tabGroups.close(target, preserveFocus?)` | `Promise<boolean>` | Close one or more tabs or entire groups. |
| `window.tabGroups.move(tab, targetGroup, index?)` | `Promise<boolean>` | Move a tab to another group (by `TabGroup`, `groupId`, or `viewColumn`). |
| `window.tabGroups.focus(group)` | `boolean` | Focus a specific group. |
| `window.tabGroups.reopenClosed()` | `boolean` | Reopen the most recently closed editor from the closed stack. |

## Opening Tabs in Specific Groups

`window.openTab` accepts optional multi-group placement fields:

```ts
import * as mscode from '@mscode/api';

// Open a file beside the active editor (splits automatically if needed)
mscode.window.openTab({
  id: '/workspace/src/utils.ts',
  title: 'utils.ts',
  type: 'code',
  filePath: '/workspace/src/utils.ts',
  group: 'beside',
  pinned: true,
});

// Open a preview tab in viewColumn 2 without stealing focus
mscode.window.openTab({
  id: '/workspace/README.md',
  title: 'README.md',
  type: 'code',
  filePath: '/workspace/README.md',
  viewColumn: 2,
  preview: true,
  preserveFocus: true,
});
```

## Subscribing to Group & Tab Changes

```ts
const sub = mscode.window.tabGroups.onDidChangeTabGroups((event) => {
  console.log('Opened groups:', event.opened.map((g) => g.id));
  console.log('Closed groups:', event.closed.map((g) => g.id));
  console.log('Total groups:', mscode.window.tabGroups.all.length);
});
context.subscriptions.push(sub);
```
