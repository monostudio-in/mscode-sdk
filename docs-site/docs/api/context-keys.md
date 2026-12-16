---
title: Workbench Context Keys
sidebar_label: Workbench Context Keys
---

Mono Studio publishes live workbench and responsive device context keys that extensions can reference in `when` clauses for keybindings, context menus, and Top Bar actions.

## Editor & Group Context Keys

| Context Key | Type | Description |
| :--- | :--- | :--- |
| `activeTabType` | `string` | Active tab type (e.g. `'code'`, `'diff'`, `'settings'`). |
| `editorGroupCount` | `number` | Number of open editor groups. |
| `multipleEditorGroups` | `boolean` | `true` when `editorGroupCount > 1`. |
| `activeEditorGroupIndex` | `number` | 1-based `viewColumn` of the focused group. |
| `activeEditorGroupEmpty` | `boolean` | `true` if the active group has no open tabs. |
| `activeEditorGroupLocked` | `boolean` | `true` if the active group is locked. |
| `editorGroupMaximized` | `boolean` | `true` if any group is currently maximized. |
| `groupEditorsCount` | `number` | Number of tabs open in the active group. |
| `editorIsPinned` | `boolean` | `true` if the active tab in the active group is pinned. |
| `editorIsPreview` | `boolean` | `true` if the active tab is a preview tab. |
| `editorIsDirty` | `boolean` | `true` if the active tab has unsaved edits. |
| `isInDiffEditor` | `boolean` | `true` if the active editor is a diff view. |
| `textCompareEditorVisible` | `boolean` | `true` if any visible group shows a diff view. |
| `canNavigateBack` / `canNavigateForward` | `boolean` | Navigation history availability. |

## Device & Responsive Context Keys

| Context Key | Type | Description |
| :--- | :--- | :--- |
| `sizeClass` | `'compact' \| 'medium' \| 'expanded'` | Active stage size class. |
| `isPhone` / `isTablet` / `isFoldable` | `boolean` | Form factor flags. |
| `hasHardwareKeyboard` | `boolean` | Physical keyboard presence. |
| `pointerType` | `'touch' \| 'mouse' \| 'pen'` | Last used input pointer. |
| `keyboardVisible` | `boolean` | Whether the mobile soft keyboard is open. |
| `zenMode` | `boolean` | Whether Zen Mode is active. |
