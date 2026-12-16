---
title: Workbench Editor & Mobile Settings
sidebar_label: Workbench Settings
---

All VS Code-compatible Editor Group settings and Mono Studio mobile/tablet responsive split settings available under `workbench.editor.*`.

## Editor Groups & Tabs

| Setting Key | Default | Values | Description |
| :--- | :--- | :--- | :--- |
| `workbench.editor.showTabs` | `'multiple'` | `'multiple' \| 'single' \| 'none'` | Controls split group tab strip display. |
| `workbench.editor.enablePreview` | `false` | `boolean` | Reuse a single preview tab slot (italic title) until edited or kept open. |
| `workbench.editor.tabSizing` | `'fit'` | `'fit' \| 'shrink' \| 'fixed'` | Tab width sizing behavior. |
| `workbench.editor.tabHeight` | `'normal'` | `'normal' \| 'compact'` | Vertical height of group tab strips. |
| `workbench.editor.wrapTabs` | `false` | `boolean` | Wrap tabs onto multiple rows instead of scrolling. |
| `workbench.editor.highlightModifiedTabs` | `false` | `boolean` | Highlight dirty tabs with an accent bar. |
| `workbench.editor.openPositioning` | `'right'` | `'left' \| 'right' \| 'first' \| 'last'` | Insertion index for newly opened tabs. |
| `workbench.editor.openSideBySideDirection` | `'right'` | `'right' \| 'down'` | Default direction for `workbench.action.splitEditor`. |
| `workbench.editor.revealIfOpen` | `false` | `boolean` | Focus an existing tab in another group instead of duplicating it. |
| `workbench.editor.focusRecentEditorAfterClose` | `true` | `boolean` | Focus MRU tab after closing the active editor. |

## Mobile & Tablet Adaptive Split Settings

| Setting Key | Default | Values | Description |
| :--- | :--- | :--- | :--- |
| `workbench.editor.mobile.maxGroups` | `'auto'` | `'auto' \| 1 \| 2 \| 3 \| 4` | Maximum simultaneous editor groups on touch layouts. |
| `workbench.editor.mobile.compactSplitMode` | `'stacked'` | `'stacked' \| 'paged'` | Compact phone layout: vertical stacked splitter or full-screen paged switcher bar. |
| `workbench.editor.mobile.keyboardFocusMode` | `'auto'` | `'auto' \| 'always' \| 'off'` | Collapse secondary groups to a 36dp header strip while the soft keyboard is visible. |
| `workbench.editor.mobile.autoAdaptLayout` | `true` | `boolean` | Automatically clamp/adapt splits when rotating or resizing. |
| `workbench.editor.mobile.allowExtensionLayout` | `true` | `boolean` | Allow extensions to rearrange splits via `window.layout.setEditorLayout()`. |
