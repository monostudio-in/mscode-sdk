---
title: Editor API & Options
sidebar_label: Editor API & Options
---

Every editor instance created by `createMonoEditor` or `editor.create` implements [`IMonoEditor`](./typedoc/index/interfaces/IMonoEditor.md) and is configured via [`MonoEditorOptions`](./typedoc/index/interfaces/MonoEditorOptions.md).

## Complete `IMonoEditor` API

### Identity & DOM Access

| Method | Signature | Description |
| --- | --- | --- |
| `getId` | `() => string` | Returns unique editor ID (`mono.editor.<n>`). |
| `getEditorType` | `() => string` | Returns `'vs.editor.ICodeEditor'`. |
| `getDomNode` | `() => HTMLElement \| null` | Root interactive editor DOM element (`null` after `dispose()`). |
| `getContainerDomNode` | `() => HTMLElement` | Host element originally passed to `createMonoEditor`. |

### Model, Language & Programmatic Edits

| Method | Signature | Description |
| --- | --- | --- |
| `getValue` | `() => string` | Full text of the active model. |
| `setValue` | `(value: string) => void` | Replaces document text, resets scroll/caret to `(1, 1)`, clears folds, and emits content event. |
| `getLanguageId` | `() => string` | Current language ID of the active model. |
| `setLanguageId` | `(id: string) => void` | Switches tokenizer, brackets, structure tree, and folding for `id`. |
| `getModelVersionId` | `() => number` | Strictly increasing model edit version. |
| `getAlternativeVersionId` | `() => number` | Editor-tracked version ID (increments on undo/redo too). |
| `getModel` | `() => IMonoTextModel` | Returns the [`IMonoTextModel`](./typedoc/index/interfaces/IMonoTextModel.md) facade over the active model. |
| `setModel` | `(model: IMonoTextModel \| null) => void` | Swaps active model while automatically saving/restoring per-model scroll, selections, and folds. |
| `pushUndoStop` | `() => boolean` | Forces a boundary on the model's undo grouping stack. |
| `executeEdits` | `(source, edits, endCursorState?) => boolean` | Applies [`IIdentifiedSingleEditOperation[]`](./typedoc/index/interfaces/IIdentifiedSingleEditOperation.md) atomically (`readOnly` blocks return `false`). |
| `pushEditOperations?` | `(beforeCursorState, editOperations, cursorStateComputer?) => ISelection[] \| null` | Monaco-compatible alias over `executeEdits`. |

### Cursors, Selections & Revealing

| Method | Signature | Description |
| --- | --- | --- |
| `getPosition` | `() => IPosition` | Primary caret `{ lineNumber, column }`. |
| `setPosition` | `(positionOrLine: IPosition \| number, column?: number) => void` | Moves caret (unfolding hidden target lines automatically) and reveals it. |
| `getSelection` | `() => ISelection` | Primary selection `{ selectionStartLineNumber, selectionStartColumn, positionLineNumber, positionColumn }`. |
| `setSelection` | `(selection: ISelection) => void` | Sets a single selection. |
| `getSelections` | `() => ISelection[]` | All active cursors/selections (multi-cursor aware). |
| `setSelections` | `(selections: ISelection[]) => void` | Sets multi-cursor selections and updates hidden textarea + canvas. |
| `revealLine` | `(lineNumber: number, scrollType?) => void` | Scrolls line into view vertically. |
| `revealLineInCenter` | `(lineNumber: number, scrollType?) => void` | Centers `lineNumber` vertically in viewport. |
| `revealLines` | `(startLineNumber: number, endLineNumber: number, scrollType?) => void` | Ensures a line range is visible. |
| `revealLinesInCenter` | `(startLineNumber: number, endLineNumber: number, scrollType?) => void` | Centers a line range vertically. |
| `revealPosition` | `(position: IPosition, scrollType?) => void` | Scrolls both vertically and horizontally to `position`. |
| `revealPositionInCenter` | `(position: IPosition, scrollType?) => void` | Centers line vertically then ensures column visibility. |
| `revealRange` | `(range: IRange, scrollType?) => void` | Reveals a full range. |
| `revealRangeInCenter` | `(range: IRange, scrollType?) => void` | Centers a range vertically and reveals horizontally. |

### Scroll, Viewport Metrics & Coordinate Hit-Testing

| Method | Signature | Description |
| --- | --- | --- |
| `getScrollTop` / `setScrollTop` | `() => number` / `(scrollTop: number, scrollType?) => void` | Read/write vertical scroll offset (CSS px). |
| `getScrollLeft` / `setScrollLeft` | `() => number` / `(scrollLeft: number, scrollType?) => void` | Read/write horizontal scroll offset (CSS px). |
| `setScrollPosition` | `(pos: { scrollTop?: number; scrollLeft?: number }, scrollType?) => void` | Atomic scroll update. |
| `getScrollHeight` / `getScrollWidth` | `() => number` | Total scrollable surface dimensions (including overscroll beyond last line). |
| `getContentHeight` / `getContentWidth` | `() => number` | Tight rendered content height/width. |
| `getVisibleRanges` | `() => IRange[]` | Currently visible line/column ranges. |
| `getLayoutInfo` | `() => IEditorLayoutInfo` | Full [`IEditorLayoutInfo`](./typedoc/index/interfaces/IEditorLayoutInfo.md) (`width`, `height`, `glyphMarginLeft`, `glyphMarginWidth`, `lineNumbersLeft`, `lineNumbersWidth`, `lineNumbersMinChars`, `decorationsLeft`, `decorationsWidth`, `contentLeft`, `contentWidth`, `minimap`). |
| `getTargetAtClientPoint` | `(clientX: number, clientY: number) => IMouseTarget \| null` | Hit-tests viewport coordinates into [`IMouseTarget`](./typedoc/index/interfaces/IMouseTarget.md) + [`MouseTargetType`](./typedoc/index/type-aliases/MouseTargetType.md). |
| `getScrolledVisiblePosition` | `(position: IPosition) => { top: number; left: number; height: number } \| null` | Viewport-relative CSS coordinates for anchoring custom popups/widgets. |
| `getTopForLineNumber` / `getBottomForLineNumber` | `(lineNumber: number) => number` | Document-space vertical pixel coordinates (respecting word wrap, folds, and view zones). |
| `getOffsetForColumn` | `(lineNumber: number, column: number) => number` | Horizontal content offset in CSS px for `(lineNumber, column)`. |
| `setHiddenAreas` | `(ranges: readonly IRange[]) => void` | Hides ranges cleanly (used internally by Diff & Folding views). |

### Content Widgets, Overlay Widgets & Inline View Zones

- **`addContentWidget(widget: IContentWidget)` / `layoutContentWidget(widget)` / `removeContentWidget(widget)`**: Anchors a DOM node at a buffer position with [`ContentWidgetPositionPreference`](./typedoc/index/type-aliases/ContentWidgetPositionPreference.md) (`EXACT = 0`, `ABOVE = 1`, `BELOW = 2`).
- **`addOverlayWidget(widget: IOverlayWidget)` / `layoutOverlayWidget(widget)` / `removeOverlayWidget(widget)`**: Pins a DOM node at [`OverlayWidgetPositionPreference`](./typedoc/index/type-aliases/OverlayWidgetPositionPreference.md) (`TOP_RIGHT_CORNER = 0`, `BOTTOM_RIGHT_CORNER = 1`, `TOP_CENTER = 2`).
- **`changeViewZones(callback: (accessor: IViewZoneChangeAccessor) => void)`**: Inserts/removes inline vertical gaps ([`IViewZone`](./typedoc/index/interfaces/IViewZone.md) with `afterLineNumber`, `heightInPx` / `heightInLines`, `domNode`, `onDomNodeTop`, `onComputedHeight`). Powers inline widgets such as [`ReferencesPeekView`](./typedoc/index/classes/ReferencesPeekView.md).

### View State, Focus, Layout & Options

- `saveViewState(): IEditorViewState | null` and `restoreViewState(state: IEditorViewState | null): void` preserve cursor state and scroll positions across model swaps or file switches.
- `focus()`, `blur()`, `hasTextFocus()`, `hasWidgetFocus()`, `layout(dimension?: IDimension)`
- `updateOptions(options: Partial<MonoEditorOptions>)` — calls `diffEditorOptions(patch)` internally; you can inspect raw options via `getRawOptions()`, merged options via `getOptions()`, single values via `getOption<T>(name)`, and change theme via `setTheme(theme)`.
- `setStickyScroll(opts: MonoStickyScrollOptions)`

### Actions, Commands, Context Keys, Palette & Bindings

- `addAction(action: MonoAction)` / `getAction(id)` / `getSupportedActions()` / `trigger(source, handlerId, payload?)`
- `createContextKey<T>(key, defaultValue)` / `setContext(key, value)`
- `registerCommand(id, handler, meta?)` / `executeCommand(id, ...args)`
- `getCommandsForPalette(filter?)` / `getPaletteService()`
- `addContextMenuItem(item)` / `removeContextMenuItem(id)` / `setContextMenuItems(items)` / `setContextMenuStyle(style)` / `showContextMenu()` / `hideContextMenu()`
- `addKeybinding(binding)` / `removeKeybinding(id)` / `listKeybindings()` / `setExternalKeybindingsManaged(managed)` / `onDidChangeKeybindings(listener)`

### Decorations, Markers, Find, Folding, Ghost Text, Structure & Breadcrumbs

- `deltaDecorations` / `createDecorationsCollection` / `setModelMarkers` / `getModelMarkers`
- `revealFind()` / `revealReplace()`
- `getFoldedCount()` / `foldAll()` / `unfoldAll()` / `toggleFoldAtLine(lineNumber)`
- `setGhostTexts(items)` / `clearGhostTexts(owner?)` / `getGhostTexts(owner?)` / `acceptGhostText()` / `acceptGhostTextWord()` / `acceptGhostTextLine()` / `nextGhostText()` / `prevGhostText()` / `dismissGhostText()`
- `getDocumentSymbols(): Promise<DocumentSymbol[]>` / `getStructure(): IDocumentStructure` / `getBreadcrumbs(): IBreadcrumbsModel | undefined`
- `dispose(): void`

---

## All 30 `IMonoEditor` Events

Every `on*` method returns a [`MonoDisposable`](./typedoc/index/type-aliases/MonoDisposable.md) (`{ dispose(): void }`):

| Event | Listener Payload |
| --- | --- |
| `onDidChangeModel` | [`IModelChangedEvent`](./typedoc/index/interfaces/IModelChangedEvent.md) (`{ oldModelUrl, newModelUrl }`) |
| `onDidChangeModelContent` | [`MonoContentChangeEvent`](./typedoc/index/type-aliases/MonoContentChangeEvent.md) (`changes`, `eol`, `versionId`, `isUndoing`, `isRedoing`, `isFlush`, lazy `value`) |
| `onDidChangeModelLanguage` | [`IModelLanguageChangedEvent`](./typedoc/index/interfaces/IModelLanguageChangedEvent.md) (`{ oldLanguage, newLanguage }`) |
| `onDidChangeModelOptions` | [`IModelOptionsChangedEvent`](./typedoc/index/interfaces/IModelOptionsChangedEvent.md) |
| `onDidChangeModelDecorations` | [`IModelDecorationsChangedEvent`](./typedoc/index/interfaces/IModelDecorationsChangedEvent.md) |
| `onDidChangeConfiguration` | `Partial<MonoEditorOptions>` |
| `onDidLayoutChange` | [`IEditorLayoutInfo`](./typedoc/index/interfaces/IEditorLayoutInfo.md) |
| `onDidContentSizeChange` | [`IContentSizeChangedEvent`](./typedoc/index/interfaces/IContentSizeChangedEvent.md) (`contentWidth`, `contentHeight`, changed flags) |
| `onDidChangeCursorPosition` | [`ICursorPositionChangedEvent`](./typedoc/index/interfaces/ICursorPositionChangedEvent.md) (`position`, `secondaryPositions`, `reason`, `source`) |
| `onDidChangeCursorSelection` | [`ICursorSelectionChangedEvent`](./typedoc/index/interfaces/ICursorSelectionChangedEvent.md) (`selection`, `secondarySelections`, `modelVersionId`, `oldSelections`, `oldModelVersionId`, `source`, `reason`) |
| `onDidScrollChange` | [`IScrollEvent`](./typedoc/index/interfaces/IScrollEvent.md) (`scrollTop`, `scrollLeft`, `scrollWidth`, `scrollHeight`, `scrollTopChanged`, `scrollLeftChanged`) |
| `onDidFocusEditorText` / `onDidBlurEditorText` | `() => void` |
| `onDidFocusEditorWidget` / `onDidBlurEditorWidget` | `() => void` |
| `onDidPaste` | [`IPasteEvent`](./typedoc/index/interfaces/IPasteEvent.md) (`{ range, languageId }`) |
| `onDidCompositionStart` / `onDidCompositionEnd` | `() => void` |
| `onMouseDown` / `onMouseUp` / `onMouseMove` / `onMouseLeave` | [`IEditorMouseEvent`](./typedoc/index/interfaces/IEditorMouseEvent.md) (`event`, `target: IMouseTarget`) |
| `onContextMenu` | [`IEditorMouseEvent`](./typedoc/index/interfaces/IEditorMouseEvent.md) |
| `onKeyDown` / `onKeyUp` | `KeyboardEvent` |
| `onDidDispose` | `() => void` |
| `onDidChangeMarkers` | `IMarker[]` |
| `onDidClickInlayHint` | [`IInlayHintClickEvent`](./typedoc/index/interfaces/IInlayHintClickEvent.md) |
| `onDidRequestGoToLine` | [`IGoToLineRequestEvent`](./typedoc/index/interfaces/IGoToLineRequestEvent.md) (`{ lineNumber, column, lineCount }`) |
| `onDidRequestGoToSymbol` | `() => void` |
| `onDidChangeBreadcrumbs` | [`IBreadcrumbsSnapshot`](./typedoc/index/interfaces/IBreadcrumbsSnapshot.md) |
| `onDidChangeKeybindings` | `() => void` (returns plain `() => void` unsubscriber) |

---

## Complete `MonoEditorOptions` Reference

All fields in [`MonoEditorOptions`](./typedoc/index/interfaces/MonoEditorOptions.md) are optional and can be passed at creation time or patched later with `editor.updateOptions(patch)`.

### Model, Content & Localization

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `''` | Initial buffer text when creating without `model`. |
| `language` | `string` | `'plaintext'` | Language ID for syntax highlighting, brackets, and LSP providers. |
| `model` | `IMonoTextModel` | — | Attach an existing standalone model created by `editor.createModel()`. |
| `uri` | `string \| Uri` | auto `inmemory://` | Optional URI when creating an editor without `model`. |
| `readOnly` | `boolean` | `false` | Disables text mutations and shows subtle read-only feedback when typed into. |
| `readOnlyMessage` | `string \| { value: string }` | `''` | Custom message shown when attempting to edit while `readOnly` is `true`. |
| `localize` | `(message: string) => string` | — | Optional UI string localizer injected by the host application. |
| `undoGroupIdleMs` | `number` | model default | Idle delay before merging sequential typing into a new undo stack entry. |

### Typography, Gutter & Rendering

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `fontFamily` | `string` | `DEFAULT_MONO_FONT_FAMILY` | Monospace stack (`withEmojiFontFallback` appends emoji fonts if absent). |
| `fontSize` | `number` | `14` | Font size in CSS px. |
| `fontWeight` | `string \| number` | `'500'` | Font weight normalized via `normalizeFontWeight` (`100`–`900`, `'normal'`, `'bold'`). |
| `fontLigatures` | `boolean \| string` | `true` | Enables ligature shaping on canvas. |
| `lineHeight` | `number` | `Math.round(fontSize * 1.45)` | Line height in CSS px. |
| `lineNumbers` | [`MonoLineNumbers`](./typedoc/index/type-aliases/MonoLineNumbers.md) | `'on'` | `'on' \| 'off' \| 'relative' \| 'interval' \| ((lineNumber: number) => string)`. |
| `lineNumbersMinChars` | `number` | `2` | Minimum character digits reserved for line numbers. |
| `glyphMargin` | `boolean` | `false` | Reserves 18 CSS px on the far left for breakpoints & glyph badges. |
| `renderWhitespace` | [`RenderWhitespaceMode`](./typedoc/index/type-aliases/RenderWhitespaceMode.md) | `'none'` | `'none' \| 'boundary' \| 'selection' \| 'trailing' \| 'all'`. |
| `renderControlCharacters` | `boolean` | `true` | Draws visible control-character markers. |
| `rulers` | `readonly number[]` | `[]` | Vertical column guide lines (e.g. `[80, 120]`). |
| `renderLineHighlight` | [`RenderLineHighlightMode`](./typedoc/index/type-aliases/RenderLineHighlightMode.md) | `'line'` | `'none' \| 'gutter' \| 'line' \| 'all'`. |
| `lineHighlightStyle` | [`LineHighlightStyleMode`](./typedoc/index/type-aliases/LineHighlightStyleMode.md) | `'background'` | `'background' \| 'border'`. |
| `showUnused` | `boolean` | `true` | Dims ranges marked with `MarkerTag.Unnecessary`. |
| `theme` | `Partial<MonoEditorTheme>` | `DEFAULT_THEME` + active service theme | Per-instance canvas color overrides. |
| `overscan` | `number` | `3` | Extra lines pre-painted above/below viewport for tear-free scrolling. |
| `scrollBeyondLastLine` | `boolean` | `true` | Allows scrolling the last line up toward the top of the viewport. |
| `scrollbar` | [`OverlayScrollbarOptions`](./typedoc/index/interfaces/OverlayScrollbarOptions.md) | auto overlay | Controls vertical/horizontal visibility, thumb height/width, fade delay (`900` ms), `hideVerticalOnScrollEnd`, `hideHorizontalOnScrollEnd`, and `verticalMinLines`. |
| `minimap` | [`MonoMinimapOptions`](./typedoc/index/interfaces/MonoMinimapOptions.md) | `{ enabled: false, side: 'right', maxColumn: 100, renderCharacters: true, showSlider: 'always' }` | High-DPI Canvas minimap panel. |

### Cursors, Multi-Cursor, Indentation & Editing

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `cursorStyle` | [`CursorStyleMode`](./typedoc/index/type-aliases/CursorStyleMode.md) | `'line'` | `'line' \| 'block' \| 'underline' \| 'line-thin' \| 'block-outline' \| 'underline-thin'`. |
| `cursorWidth` | `number` | `2` | Caret width in px (clamped `1..10`) for `'line'` cursor style. |
| `cursorBlinking` | [`CursorBlinkingMode`](./typedoc/index/type-aliases/CursorBlinkingMode.md) | `'blink'` | `'blink' \| 'smooth' \| 'phase' \| 'expand' \| 'solid'`. |
| `cursorSurroundingLines` | `number` | `0` | Minimum visible lines above/below caret when scrolling. |
| `cursorSurroundingLinesStyle` | [`CursorSurroundingLinesStyleMode`](./typedoc/index/type-aliases/CursorSurroundingLinesStyleMode.md) | `'default'` | `'default' \| 'all'`. |
| `cursorSmoothCaretAnimation` | [`CursorSmoothCaretAnimationMode`](./typedoc/index/type-aliases/CursorSmoothCaretAnimationMode.md) | `'off'` | `'off' \| 'explicit' \| 'on'`. |
| `dynamicCaretColor` | `boolean` | `false` | Adapts caret tint to token under caret using `resolveDynamicCaretColor`. |
| `multiCursorModifier` | [`MultiCursorModifierMode`](./typedoc/index/type-aliases/MultiCursorModifierMode.md) | `'alt'` | `'ctrlCmd' \| 'alt'` click modifier to place extra cursors. |
| `multiCursorPaste` | [`MultiCursorPasteMode`](./typedoc/index/type-aliases/MultiCursorPasteMode.md) | `'spread'` | `'spread' \| 'full'` when pasting lines across multiple cursors. |
| `multiCursorLimit` | `number` | `10000` | Maximum concurrent cursors (clamped `1..100000`). |
| `tabSize` | `number` | `2` | Tab width in spaces. |
| `indentSize` | `'tabSize' \| number` | `'tabSize'` | Indentation step size. |
| `insertSpaces` | `boolean` | `true` | Insert spaces instead of `\t`. |
| `detectIndentation` | `boolean` | `false` | Auto-detect `tabSize`/`insertSpaces` from file content on load. |
| `trimAutoWhitespace` | `boolean` | `true` | Strips whitespace on auto-indented blank lines. |
| `stickyTabStops` / `useTabStops` | `boolean` | `false` | Moves cursor/backspace across space-indentation multiples as virtual tabs. |
| `emptySelectionClipboard` | `boolean` | `true` | Copying/cutting with an empty selection operates on the whole current line. |
| `formatOnPaste` | `boolean` | `false` | Triggers `MonoCommands.FormatDocument` automatically after paste. |
| `formatOnType` | `boolean` | `false` | Queries `OnTypeFormattingEditProvider` on trigger characters. |
| `defaultFormatter` | `string` | `''` | Preferred formatter ID when multiple are registered. |
| `autoClosingBrackets` | [`AutoClosingBehavior`](./typedoc/index/type-aliases/AutoClosingBehavior.md) | `'languageDefined'` | `'always' \| 'languageDefined' \| 'beforeWhitespace' \| 'never'`. |
| `autoClosingQuotes` | [`AutoClosingBehavior`](./typedoc/index/type-aliases/AutoClosingBehavior.md) | `'languageDefined'` | `'always' \| 'languageDefined' \| 'beforeWhitespace' \| 'never'`. |
| `autoClosingDelete` | `'always' \| 'auto' \| 'never'` | `'auto'` | Deletes matching closing pair when backspacing opening pair. |
| `autoSurround` | [`AutoSurroundBehavior`](./typedoc/index/type-aliases/AutoSurroundBehavior.md) | `'languageDefined'` | `'languageDefined' \| 'quotes' \| 'brackets' \| 'never'`. |
| `autoIndent` | [`AutoIndentBehavior`](./typedoc/index/type-aliases/AutoIndentBehavior.md) | `'advanced'` | `'none' \| 'keep' \| 'brackets' \| 'advanced' \| 'full'`. |
| `bracketEnterIndent` | `boolean` | `true` | Splits `{\|}` onto an indented body line on Enter. |
| `linkedEditing` | `boolean` | `true` | Synchronizes paired edits such as JSX/HTML opening + closing tags. |
| `selectWholeUrl` | `boolean` | `true` | Double-clicking/selecting on a URL captures the full link span. |

### Word Wrap, Folding, Guides, Brackets & Sticky Scroll

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `wordWrap` | [`WordWrapMode`](./typedoc/index/type-aliases/WordWrapMode.md) | `'off'` | `'off' \| 'on' \| 'wordWrapColumn' \| 'bounded'`. |
| `wordWrapColumn` | `number` | `80` | Wrap column for `'wordWrapColumn'` / `'bounded'` (min `10`). |
| `wrappingIndent` | [`WrappingIndentMode`](./typedoc/index/type-aliases/WrappingIndentMode.md) | `'same'` | `'none' \| 'same' \| 'indent' \| 'deepIndent'`. |
| `folding` | `boolean \| MonoFoldingOptions` | `true` | Enables gutter fold chevrons & commands; `{ enabled, strategy, maxLines }`. |
| `foldingStrategy` | [`FoldingStrategy`](./typedoc/index/type-aliases/FoldingStrategy.md) | `'auto'` | `'auto' \| 'syntax' \| 'indentation'`. |
| `foldingHighlight` | `boolean` | `true` | Highlights folded summary line background. |
| `foldingImportsByDefault` | `boolean` | `false` | Auto-folds import/using blocks on model load. |
| `showFoldingControls` | `'always' \| 'mouseover' \| 'never'` | `'always'` | Controls chevron visibility in the gutter. |
| `guides` | `{ indentation?; highlightActiveIndentation?; bracketPairs?; bracketPairsHorizontal? }` | `{ bracketPairs: false, bracketPairsHorizontal: 'active' }` | Indentation guides and active/all bracket-pair vertical + horizontal connectors. |
| `bracketPairColorization` | `Partial<BracketPairColorizationOptions>` | `DEFAULT_BRACKET_COLORIZATION_OPTIONS` | 5-level rainbow brackets (`enabled`, `maxLevels`, `pairs`, `independentColorPoolPerBracketType`, `maxLines`, `maxLineLength`, `languageRules`). |
| `maxTokenizationLineLength` | `number` | tokenizer default | Caps per-line regex tokenization cost on huge minified lines. |
| `matchBrackets` | `'always' \| 'near' \| 'never'` | `'always'` | Highlights matching bracket pair around cursor. |
| `occurrencesHighlight` | `boolean` | `true` | Highlights matching identifiers visible in the viewport. |
| `stickyScroll` | [`MonoStickyScrollOptions`](./typedoc/index/interfaces/MonoStickyScrollOptions.md) | `DEFAULT_STICKY_SCROLL` | `{ enabled, maxLineCount, defaultModel, scrollWithEditor, activeLineSticky, bottomActiveSticky }`. |

### IntelliSense, Diagnostics, Color Picker, Hover, Inlay Hints & Ghost Text

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `quickSuggestions` | `boolean \| { other?; comments?; strings? }` | `true` | Auto-triggers autocomplete while typing outside/inside strings & comments. |
| `quickSuggestionsDelay` | `number` | `10` | Debounce delay (ms) before quick suggestions open. |
| `suggestOnTriggerCharacters` | `boolean` | `true` | Triggers completion immediately on `.`, `:`, `<`, `/`, etc. |
| `acceptSuggestionOnCommitCharacter` | `boolean` | `true` | Accepts active completion when typing commit characters. |
| `acceptSuggestionOnEnter` | `'on' \| 'smart' \| 'off'` | `'on'` | Controls whether `Enter` accepts selected completion. |
| `suggestSelection` | `'first' \| 'recentlyUsed' \| 'recentlyUsedByPrefix'` | `'first'` | Pre-selection heuristic in completion widget. |
| `suggestFontSize` / `suggestLineHeight` | `number` | editor font defaults | Overrides typography in Suggest rows. |
| `suggestMatchOnWordStartOnly` | `boolean` | `false` | Strict prefix matching vs fuzzy substring scoring. |
| `wordBasedSuggestions` | `'off' \| 'currentDocument' \| 'matchingDocuments' \| 'allDocuments'` | `'currentDocument'` | Fallback word completion sources. |
| `snippetSuggestions` | `'top' \| 'bottom' \| 'inline' \| 'none'` | `'inline'` | Sort placement for `CompletionItemKind.Snippet` entries. |
| `tabCompletion` | `'on' \| 'off' \| 'onlySnippets'` | `'off'` | Tab-key snippet/completion expansion. |
| `suggest` | `MonoSuggestOptions` | — | Controls `docs` (`'off' \| 'auto' \| 'side' \| 'below'`), `mode` (`'palette' \| 'ghost'`), `insertMode` (`'insert' \| 'replace'`), `preview`, `previewMode`, `showIcons`, `showStatusBar`, `filterGraceful`, `localityBonus`, and per-kind toggles (`showMethods` .. `showIssues`). |
| `signatureHelp` | `{ enabled?; trigger?; cycle? }` | `{ enabled: true, trigger: 'auto', cycle: true }` | Parameter hints widget (`SignatureHelpController`). |
| `hover` | `{ enabled?; trigger?; delay?; hidingDelay?; sticky?; above?; openOnMouseHover? }` | coarse-pointer aware | Touch tap or mouse hover tooltips (`'click' \| 'hover' \| 'off'`). |
| `diagnostics` | `{ popup?: 'hover' \| 'click' \| 'off'; underlineStyle?: DiagnosticUnderlineStyle }` | `{ underlineStyle: 'squiggle' }` | Configures diagnostic underline shape (`'squiggle-xs'`, `'squiggle-sm'`, `'squiggle'`, `'solid'`, `'double'`, `'dashed'`, `'highlight'`) & popup trigger. |
| `errorLens` | `boolean \| MonoErrorLensOptions` | `false` | Inline trailing error text on diagnostic lines (`{ enabled, maxLength }`). |
| `lightbulb` | `{ enabled?: 'off' \| 'on' \| 'onCode' }` | `'on'` | Floating Quick Fix lightbulb (`CodeActionLightbulbWidget`). |
| `codeLens` / `codeLensFontSize` / `codeLensFontFamily` | `boolean` / `number` / `string` | `codeLens: true` | Renders clickable CodeLens rows above declarations. |
| `colorDecorators` / `colorDecoratorsOpenOnHover` / `colorDecoratorsRules` | `boolean` / `boolean` / [`ColorDecoratorRules`](./typedoc/index/interfaces/ColorDecoratorRules.md) | `true` | Inline color swatch bullets + [`ColorPickerWidget`](./typedoc/index/classes/ColorPickerWidget.md). |
| `inlayHints` | `{ enabled?; fontSize?; fontFamily?; padding?; onClick?: 'placeCursor' \| 'bubble' \| 'none' }` | `{ enabled: true }` | Renders virtual inline type/parameter chips inside lines. |
| `inlineSuggest` | `{ enabled?; debounceMs?; showToolbar?: 'always' \| 'touch' \| 'onHover' \| 'never'; italic? }` | `{ enabled: true }` | Multiline Ghost Text completions + touch accept/word/line toolbar. |
| `semanticHighlighting` | `{ enabled?: boolean }` | `{ enabled: true }` | Applies semantic tokens over base regex tokenization. |
| `links` | `boolean` | `true` | Detects/renders clickable URLs & `LinkProvider` links. |

### Navigation, Breadcrumbs, Context Menu & Mobile / Accessibility

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `quickNav` | [`MonoQuickNavOptions`](./typedoc/index/interfaces/MonoQuickNavOptions.md) | — | `{ gotoLine?: 'builtin' \| 'external', gotoSymbol?: 'builtin' \| 'external' }` lets hosts override Go-To-Line / Go-To-Symbol UI via `onDidRequestGoToLine` / `onDidRequestGoToSymbol`. |
| `breadcrumbs` | [`MonoBreadcrumbsOptions`](./typedoc/index/interfaces/MonoBreadcrumbsOptions.md) | `DEFAULT_BREADCRUMBS_OPTIONS` | Configures document symbol + file path breadcrumbs (`enabled`, `filePath`, `symbolPath`, `icons`, `symbolSortOrder`, `symbolPathSeparator`, `showSymbolDetails`, `folderClickBehavior`, and 26 `show*` symbol-kind filters). |
| `contextMenu` | `MonoContextMenuOptions` | `{ enabled: true }` | Configures `type` (`'horizontal' \| 'vertical'`), `animation` (`'cascade' \| 'smooth' \| 'none'`), `horizontal`, `vertical`, and `maxHeight`. |
| `pinchZoom` | `boolean` | `true` | Two-finger pinch gesture dynamically adjusts `fontSize`. |
| `mobileQuickKeys` | `boolean \| MonoMobileQuickKeysOptions` | `false` | Shows customizable mobile symbol accessory bar (`keys?: readonly { label; insert?; command? }[]`). |
| `ariaLabel` | `string` | `'Mono Code Editor'` | Screen-reader label applied to the hidden input element. |
| `accessibilitySupport` | `'auto' \| 'on' \| 'off'` | `'auto'` | Screen-reader live region announcement mode. |

---

## Gutter Layout & Metrics

Mono Editor computes left gutter sizing from a shared internal layout helper (`computeGutterLayout`, widths in CSS px):

```
[ glyphMargin (18px if glyphMargin) | 6px pad | line numbers | 6px or 4px pad | fold chevron (14px) ]
```

External callers can inspect the resolved pixel geometry via [`getLayoutInfo()`](./typedoc/index/classes/MonoEditor.md#getlayoutinfo) (`IEditorLayoutInfo`), which reports `width`, `height`, `contentWidth`, `contentHeight`, `contentLeft`, `lineNumbersLeft`, `lineNumbersWidth`, `glyphMarginLeft`, `glyphMarginWidth`, and `minimapLeft`.
