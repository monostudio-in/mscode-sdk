---
title: Commands, Keybindings, Menus, Find & Palette
description: Complete reference for MonoCommands (71 actions), CommandsRegistry, CommandService, ContextKeyService, KeybindingService, MenuRegistry, PaletteService, FindController, codicons, and haptics.
---

# Commands, Keybindings, Menus, Find & Palette

Mono Editor implements Monaco's command, context-key (`when` clauses), keybinding, menu contribution, and quick-access palette architecture so host apps and plugins integrate cleanly without coupling UI chrome to editor internals.

---

## Commands & Context Keys

### `CommandService`, `CommandsRegistry` & `ContextKeyService`

- [`CommandsRegistry`](./typedoc/index/classes/CommandsRegistry.md): stores commands (`registerCommand`, `unregisterCommand`, `hasCommand`, `getCommand`, `executeCommand`, `getCommands`, `getCommandsForPalette`, `setShortcutResolver`)
- [`CommandService`](./typedoc/index/classes/CommandService.md): per-editor hub powering `editor.addAction(action: MonoAction)` and `editor.executeCommand(id, ...args)`. Initializes default keys (`editorFocus`, `editorTextFocus`, `editorReadonly`, `editorHasSelection`, `editorHasMultipleSelections`, `textInputFocus`).
- [`ContextKeyService`](./typedoc/index/classes/ContextKeyService.md): reactive context store (`set`, `get`, `createKey`, `onDidChange`, `match`)
- [`evaluateWhenExpression`](./typedoc/index/functions/evaluateWhenExpression.md): parses `!key`, `key == value`, `key != value`, `&&`, `||`, and nested parentheses

Types: [`MonoAction`](./typedoc/index/interfaces/MonoAction.md), [`MonoCommand`](./typedoc/index/interfaces/MonoCommand.md), [`MonoCommandHandler`](./typedoc/index/type-aliases/MonoCommandHandler.md), [`MonoRegisteredCommand`](./typedoc/index/interfaces/MonoRegisteredCommand.md).

---

## Keybindings & All 71 `MonoCommands`

[`KeybindingService`](./typedoc/index/classes/KeybindingService.md) binds [`KeyCode`](./typedoc/index/variables/KeyCode.md) + [`KeyMod`](./typedoc/index/variables/KeyMod.md) (`CtrlCmd`, `Shift`, `Alt`, `WinCtrl`) chords (`KeyMod.CtrlCmd | KeyCode.KeyS`) via [`MonoKeybinding`](./typedoc/index/interfaces/MonoKeybinding.md).

[`MonoCommands`](./typedoc/index/variables/MonoCommands.md) exposes **71 built-in command IDs**:

- **Clipboard & Editing:** `Undo` (`'undo'`), `Redo` (`'redo'`), `Copy` (`'editor.action.clipboardCopyAction'`), `Cut` (`'editor.action.clipboardCutAction'`), `Paste` (`'editor.action.clipboardPasteAction'`), `SelectAll` (`'editor.action.selectAll'`), `DeleteAllLeft` (`'deleteAllLeft'`)
- **Comments & Lines:** `CommentLine` (`'editor.action.commentLine'`), `BlockComment` (`'editor.action.blockComment'`), `CopyLinesUp`, `CopyLinesDown`, `MoveLinesUp`, `MoveLinesDown`, `DeleteLines`, `DeleteDuplicateLines`, `InsertLineBefore`, `InsertLineAfter`, `JoinLines`, `SortLinesAscending`, `SortLinesDescending`, `TransposeLetters`, `TrimTrailingWhitespace`
- **Case & Indentation:** `TransformToUppercase`, `TransformToLowercase`, `TransformToTitleCase`, `ConvertIndentationToSpaces`, `ConvertIndentationToTabs`, `DetectIndentation`
- **Multi-Cursor & Smart Selection:** `InsertCursorAbove`, `InsertCursorBelow`, `AddSelectionToNextFindMatch`, `SelectHighlights`, `SmartSelectExpand`, `SmartSelectShrink`
- **Navigation, Peek & Links:** `RevealDefinition`, `PeekDefinition`, `GoToDeclaration`, `GoToTypeDefinition`, `GoToImplementation`, `ReferenceSearch`, `GoToLine`, `GoToSymbol`, `OpenLink`
- **IntelliSense, Hover & Formatting:** `ShowHover`, `TriggerParameterHints`, `QuickFix`, `Rename`, `FormatDocument`, `FormatSelection`
- **Inline Suggest (Ghost Text):** `InlineSuggestAccept`, `InlineSuggestAcceptNextWord`, `InlineSuggestAcceptNextLine`, `InlineSuggestNext`, `InlineSuggestPrev`, `InlineSuggestHide`, `InlineSuggestTrigger`
- **Folding:** `Fold`, `FoldAll`, `Unfold`, `UnfoldAll`, `ToggleFold`
- **Breadcrumbs:** `BreadcrumbsToggle`, `BreadcrumbsFocus`, `BreadcrumbsFocusAndSelect`, `BreadcrumbsFocusNext`, `BreadcrumbsFocusPrevious`, `BreadcrumbsFocusNextWithPicker`, `BreadcrumbsFocusPreviousWithPicker`, `BreadcrumbsSelectFocused`, `BreadcrumbsRevealFocused`, `BreadcrumbsSelectEditor`, `BreadcrumbsCopyPath`
- **Palette:** `CommandPalette` (`'workbench.action.showCommands'`)

---

## Context Menus (`MenuRegistry` & `menus`)

Declarative menus use the global [`menus`](./typedoc/index/variables/menus.md) registry ([`MenuRegistry`](./typedoc/index/classes/MenuRegistry.md)):

```ts
import { menus, MenuId } from '@monostudio/editor';

const reg = menus.register({
  id: 'my.plugin.copyUpper',
  menu: MenuId.EditorContext,
  command: 'my.plugin.copyUpper',
  title: 'Copy Uppercase',
  group: '0_cutcopypaste',
  order: 50,
  when: 'editorHasSelection',
  touchToolbar: 'overflow',
});
```

- Menu IDs & built-ins: [`MenuId`](./typedoc/index/variables/MenuId.md) (`EditorContext: 'editor/context'`, `EditorTouchToolbar: 'editor/touchToolbar'`), [`BUILTIN_CLIPBOARD_COMMANDS`](./typedoc/index/variables/BUILTIN_CLIPBOARD_COMMANDS.md), [`registerDefaultEditorMenuEntries`](./typedoc/index/functions/registerDefaultEditorMenuEntries.md), [`createMenuEvalContext`](./typedoc/index/functions/createMenuEvalContext.md)
- Registry types: [`MonoMenuEntry`](./typedoc/index/interfaces/MonoMenuEntry.md), [`MenuEvalContext`](./typedoc/index/interfaces/MenuEvalContext.md), [`ResolvedMenuEntry`](./typedoc/index/interfaces/ResolvedMenuEntry.md), [`ResolvedMenuGroup`](./typedoc/index/interfaces/ResolvedMenuGroup.md)
- Floating Selection Menu / Touch Toolbar customization (`editor.addMenuItem`, `removeMenuItem`, `setMenuItems`): [`MonoMenuItem`](./typedoc/index/interfaces/MonoMenuItem.md), [`MonoMenuItemId`](./typedoc/index/type-aliases/MonoMenuItemId.md), [`MonoMenuContext`](./typedoc/index/interfaces/MonoMenuContext.md), [`MonoMenuStyle`](./typedoc/index/interfaces/MonoMenuStyle.md), [`DEFAULT_MENU_STYLE`](./typedoc/index/variables/DEFAULT_MENU_STYLE.md), [`MENU_ICONS`](./typedoc/index/variables/MENU_ICONS.md)

---

## Command Palette (`PaletteService`) & In-Editor Find (`FindController`)

### `PaletteService`

[`PaletteService`](./typedoc/index/classes/PaletteService.md) manages prefix-routed quick-access providers (pre-registered with `'>'` for commands; host apps add `':'` Go to Line, `'@'` Symbols, `'/'` Search, etc.):

- `registerProvider(provider: MonoPaletteProvider)`
- `listProviders()`
- `async resolve(query)` -> `{ providerId, prefix, filter, items: MonoPaletteItem[] }`

Types: [`MonoPaletteProvider`](./typedoc/index/interfaces/MonoPaletteProvider.md), [`MonoPaletteProvideContext`](./typedoc/index/interfaces/MonoPaletteProvideContext.md), [`MonoPaletteItem`](./typedoc/index/interfaces/MonoPaletteItem.md), [`MonoPaletteCommandItem`](./typedoc/index/interfaces/MonoPaletteCommandItem.md).

### `FindController` & `findMatches`

[`FindController`](./typedoc/index/classes/FindController.md) drives the in-editor Find & Replace widget and highlights; [`findMatches`](./typedoc/index/functions/findMatches.md) exposes the pure search engine (`matchCase`, `wholeWord`, `regex`, `selectionOnly`) returning [`FindMatch`](./typedoc/index/interfaces/FindMatch.md)[]. Also see [`FindOptions`](./typedoc/index/interfaces/FindOptions.md) and [`FindState`](./typedoc/index/interfaces/FindState.md).

---

## Icons & Haptic Touch Feedback

- **Icons:** [`codicon`](./typedoc/index/functions/codicon.md)`(id)`, [`registerExtraIcon`](./typedoc/index/functions/registerExtraIcon.md)`(id, svgMarkup)`, [`hasIcon`](./typedoc/index/functions/hasIcon.md)`(id)`, [`listCodicons`](./typedoc/index/functions/listCodicons.md)`()`, [`FIND_ICON_SVG`](./typedoc/index/variables/FIND_ICON_SVG.md), [`FIND_ICONS`](./typedoc/index/variables/FIND_ICONS.md), [`CodiconId`](./typedoc/index/type-aliases/CodiconId.md)
- **Haptics & Android Touch Press:** [`haptic`](./typedoc/index/functions/haptic.md)`(style?: 'soft' | 'light' | 'medium' | 'selection')` delegates to Capacitor Haptics (or `globalThis.__monoNativeHaptics`) with `navigator.vibrate` fallback; [`attachPressFeedback`](./typedoc/index/functions/attachPressFeedback.md)`(el, { scale?, hapticOn? })` adds crisp Android scale feedback and strips sticky `:hover` on touch devices
