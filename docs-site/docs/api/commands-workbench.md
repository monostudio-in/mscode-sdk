---
title: Workbench Commands Reference
sidebar_label: Workbench Commands
---

Complete list of VS Code-compatible `workbench.action.*` and Mono Studio `monostudio.action.*` commands for Editor Groups, Split Editors, Tabs, Navigation, and Zen Mode. All commands can be invoked via `mscode.commands.executeCommand(id)` or bound in keybindings/menus.

## Split & Layout Commands

- `workbench.action.splitEditor` (`Ctrl+\`)
- `workbench.action.splitEditorRight`
- `workbench.action.splitEditorLeft`
- `workbench.action.splitEditorDown`
- `workbench.action.splitEditorUp`
- `workbench.action.toggleEditorGroupLayout` (`Shift+Alt+0`)
- `workbench.action.editorLayoutSingle`
- `workbench.action.editorLayoutTwoColumns`
- `workbench.action.editorLayoutThreeColumns`
- `workbench.action.editorLayoutTwoRows`
- `workbench.action.editorLayoutThreeRows`
- `workbench.action.editorLayoutTwoByTwoGrid`
- `workbench.action.editorLayoutTwoRowsRight`
- `workbench.action.editorLayoutTwoColumnsBottom`
- `vscode.setEditorLayout` (accepts `EditorGroupLayout` argument)

## Focus & Move Editor Groups

- `workbench.action.focusFirstEditorGroup` (`Ctrl+1`) … `workbench.action.focusEighthEditorGroup`
- `workbench.action.focusNextGroup` / `workbench.action.focusPreviousGroup`
- `workbench.action.focusLeftGroup` / `workbench.action.focusRightGroup`
- `workbench.action.focusAboveGroup` / `workbench.action.focusBelowGroup`
- `workbench.action.moveEditorToNextGroup` / `workbench.action.moveEditorToPreviousGroup`
- `workbench.action.moveEditorToLeftGroup` / `workbench.action.moveEditorToRightGroup`
- `workbench.action.moveEditorToAboveGroup` / `workbench.action.moveEditorToBelowGroup`
- `workbench.action.copyEditorToNextGroup` / `workbench.action.copyEditorToPreviousGroup`
- `workbench.action.moveActiveEditorGroupLeft` / `Right` / `Up` / `Down`
- `workbench.action.joinTwoGroups` / `workbench.action.joinAllGroups`
- `workbench.action.lockEditorGroup` / `unlockEditorGroup` / `toggleEditorGroupLock`
- `workbench.action.toggleMaximizeEditorGroup`
- `workbench.action.evenEditorWidths`

## Tabs, Cycling, Pinning & History

- `workbench.action.nextEditor` (`Ctrl+PageDown`) / `workbench.action.previousEditor` (`Ctrl+PageUp`)
- `workbench.action.nextEditorInGroup` / `workbench.action.previousEditorInGroup`
- `workbench.action.openNextRecentlyUsedEditor` / `openPreviousRecentlyUsedEditor`
- `workbench.action.openNextRecentlyUsedEditorInGroup` (`Ctrl+Tab`) / `openPreviousRecentlyUsedEditorInGroup` (`Ctrl+Shift+Tab`)
- `workbench.action.closeActiveEditor` (`Ctrl+W`)
- `workbench.action.closeEditorsInGroup`
- `workbench.action.closeOtherEditors`
- `workbench.action.closeEditorsToTheRight` / `closeEditorsToTheLeft`
- `workbench.action.closeUnmodifiedEditors`
- `workbench.action.closeAllEditors` / `closeAllGroups` / `closeEditorsInOtherGroups`
- `workbench.action.reopenClosedEditor` (`Ctrl+Shift+T`)
- `workbench.action.pinEditor` / `unpinEditor` / `keepEditor`
- `workbench.action.navigateBack` (`Alt+Left`) / `workbench.action.navigateForward` (`Alt+Right`)

## Zen Mode & Mono Studio Touch Commands

- `workbench.action.toggleZenMode`
- `monostudio.action.toggleZenMode`
- `monostudio.action.toggleFocusMode`
- `monostudio.action.moveEditorToGroup`
- `monostudio.action.switchGroup`
