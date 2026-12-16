---
title: Text Editor, Tabs & Previewers
sidebar_label: Editor & Tabs
---

Inspect and edit active documents via `window.activeTextEditor`, open or switch tabs with `window.openTab`, and register custom file previewers or tab renderers.

## Active & Visible Text Editors

- `window.activeTextEditor` — Currently focused `TextEditor` or `undefined`.
- `window.visibleTextEditors` — Readonly array of all currently visible `TextEditor` instances across split editor groups, ordered by `viewColumn`.
- `window.onDidChangeActiveTextEditor(handler)` — Fires when the focused editor changes.
- `window.onDidChangeVisibleTextEditors(handler)` — Fires when split views open, close, or switch active tabs.
- `window.onDidChangeTextEditorViewColumn(handler)` — Fires when an editor moves to another editor group.
- `window.onDidChangeTextEditorVisibleRanges(handler)` — Fires (rAF-throttled) when a visible editor scrolls or resizes.

Inside an active or visible editor:

| Member | Description |
| :--- | :--- |
| `editor.groupId` / `editor.viewColumn` | Owning editor group ID and 1-based column index. |
| `editor.visibleRanges` | Currently visible line ranges in the viewport. |
| `editor.reveal(range, at?)` | Scrolls the viewport to reveal a range (`'default' \| 'inCenter' \| 'inCenterIfOutsideViewport' \| 'atTop'`). |
| `editor.document` | `TextDocument` (`uri`, `fsPath`, `fileName`, `languageId`, `version`, `isDirty`, `eol`, `lineCount`, `lineAt`, `offsetAt`, `positionAt`, `getText`). |
| `editor.selection` / `editor.selections` | Active selection ranges (`start`, `end`, `anchor`, `active`, `isEmpty`). |
| `editor.cursor` | `{ line, column }`. |
| `editor.options` | `{ tabSize, insertSpaces }`. |
| `editor.edit(callback)` | Batch edits via `insert()`, `replace()`, and `delete()`, returning `Promise<boolean>`. |

```ts
import * as mscode from '@mscode/api';

const editor = mscode.window.activeTextEditor;
if (editor) {
  await editor.edit((builder) => {
    builder.insert(0, 0, '// Edited by Mono Studio extension\n');
  });
}
```

## Tabs API

| Member | Description |
| :--- | :--- |
| `window.tabs` | Array of open `Tab` objects. |
| `window.activeTab` | Currently focused `Tab \| undefined`. |
| `window.openTab(tabOptions)` | Open or focus a tab (`id`, `title`, `type`, `filePath`, `diffData`, `icon`, etc.). |
| `window.focusTab(tabId)` | Switch focus to an open tab. |
| `window.closeTab(tabId)` | Close a tab by ID. |
| `window.closeAllTabs()` | Close every open tab. |
| `window.registerCustomTab(type, Component)` | Render a custom React view inside a tab of type `type`. |
| `window.onDidOpenTab` / `onDidCloseTab` / `onDidChangeActiveTab` | Lifecycle events returning `Disposable`. |

## Custom File Previewers

Register a React preview component for specific extensions (PDF, Markdown, SVG, binary inspection):

```tsx
const previewer = mscode.window.registerPreviewer({
  id: 'acme.csv-preview',
  name: 'CSV Table Preview',
  extensions: ['.csv'],
  priority: 60,
  component: ({ filePath }) => <div>Previewing {filePath}</div>,
});
```

You can inspect registered previewers with `window.listPreviewers()`.

## Reference

- [TypeDoc: `window` namespace](../typedoc/mscode/index.md#mscodeapi)
