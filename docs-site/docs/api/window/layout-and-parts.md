---
title: Split Editor Layout & Workbench Parts
sidebar_label: Layout & Parts
---

Programmatically inspect and arrange split editor grids via `mscode.window.layout`, and control workbench chrome (Sidebar, Panel, Activity Bar, Status Bar, Editor Area) via `mscode.window.parts`.

## `window.layout`

Mono Studio uses the same nested `EditorGroupLayout` schema as VS Code's `vscode.setEditorLayout` command (`orientation: 0` for horizontal columns, `1` for vertical rows).

| Member | Description |
| :--- | :--- |
| `window.layout.getEditorLayout()` | Returns the current `EditorGroupLayout` tree. |
| `window.layout.setEditorLayout(layout)` | Applies a split layout and returns `{ applied, clamped, maxColumns, maxRows, layout }`. Automatically clamps to safe mobile/tablet screen caps. |
| `window.layout.onDidChangeEditorLayout(handler)` | Fires whenever splits are added, removed, flipped, or resized. |
| `window.layout.maximizeGroup(group?)` | Maximizes the target (or active) group. |
| `window.layout.restoreGroup()` | Restores the full split grid. |
| `window.layout.evenSizes()` | Resets all split proportions to equal sizes. |

### Example: 2×2 Grid Layout

```ts
const res = mscode.window.layout.setEditorLayout({
  orientation: 0, // columns
  groups: [
    { size: 0.5, groups: [{ size: 0.5 }, { size: 0.5 }] },
    { size: 0.5, groups: [{ size: 0.5 }, { size: 0.5 }] },
  ],
});

if (res.clamped) {
  mscode.window.toast.info(`Layout adapted for screen (${res.maxColumns}×${res.maxRows} max)`);
}
```

> **Note:** Users can disable programmatic layout changes from extensions via `#workbench.editor.mobile.allowExtensionLayout#`.

## `window.parts`

Inspect or toggle workbench regions cleanly without touching DOM internals:

| Part | Members |
| :--- | :--- |
| `window.parts.sidebar` | `visible`, `state` (`'hidden' \| 'collapsed' \| 'expanded'`), `width`, `show()`, `hide()`, `toggle()`, `focus()` |
| `window.parts.panel` | `visible`, `location`, `show()`, `hide()`, `toggle()`, `focus()` |
| `window.parts.activityBar` | `visible`, `show()`, `hide()`, `toggle()` |
| `window.parts.statusBar` | `visible`, `position`, `show()`, `hide()`, `toggle()` |
| `window.parts.editorArea` | `visible`, `groupCount`, `activeGroupId`, `focus()` |
| `window.parts.focus(part)` | Focuses `'editor' \| 'sidebar' \| 'panel' \| 'terminal'`. |
