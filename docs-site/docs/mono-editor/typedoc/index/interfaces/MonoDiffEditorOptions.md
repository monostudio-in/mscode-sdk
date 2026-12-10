# Interface: MonoDiffEditorOptions

Defined in: browser/diff/diffTypes.ts:29

## Extends

- `Partial`\<[`MonoEditorOptions`](MonoEditorOptions.md)\>

## Properties

### acceptSuggestionOnCommitCharacter?

> `optional` **acceptSuggestionOnCommitCharacter?**: `boolean`

Defined in: common/config/editorOptions.ts:366

#### Inherited from

`Partial.acceptSuggestionOnCommitCharacter`

***

### acceptSuggestionOnEnter?

> `optional` **acceptSuggestionOnEnter?**: `AcceptSuggestionOnEnterMode`

Defined in: common/config/editorOptions.ts:367

#### Inherited from

`Partial.acceptSuggestionOnEnter`

***

### accessibilitySupport?

> `optional` **accessibilitySupport?**: `"auto"` \| `"off"` \| `"on"`

Defined in: common/config/editorOptions.ts:350

#### Inherited from

`Partial.accessibilitySupport`

***

### ariaLabel?

> `optional` **ariaLabel?**: `string`

Defined in: common/config/editorOptions.ts:349

#### Inherited from

`Partial.ariaLabel`

***

### autoClosingBrackets?

> `optional` **autoClosingBrackets?**: [`AutoClosingBehavior`](../type-aliases/AutoClosingBehavior.md)

Defined in: common/config/editorOptions.ts:381

#### Inherited from

`Partial.autoClosingBrackets`

***

### autoClosingDelete?

> `optional` **autoClosingDelete?**: `AutoClosingDeleteMode`

Defined in: common/config/editorOptions.ts:383

#### Inherited from

`Partial.autoClosingDelete`

***

### autoClosingQuotes?

> `optional` **autoClosingQuotes?**: [`AutoClosingBehavior`](../type-aliases/AutoClosingBehavior.md)

Defined in: common/config/editorOptions.ts:382

#### Inherited from

`Partial.autoClosingQuotes`

***

### autoIndent?

> `optional` **autoIndent?**: [`AutoIndentBehavior`](../type-aliases/AutoIndentBehavior.md)

Defined in: common/config/editorOptions.ts:385

#### Inherited from

`Partial.autoIndent`

***

### autoSurround?

> `optional` **autoSurround?**: [`AutoSurroundBehavior`](../type-aliases/AutoSurroundBehavior.md)

Defined in: common/config/editorOptions.ts:384

#### Inherited from

`Partial.autoSurround`

***

### bracketEnterIndent?

> `optional` **bracketEnterIndent?**: `boolean`

Defined in: common/config/editorOptions.ts:355

#### Inherited from

`Partial.bracketEnterIndent`

***

### bracketPairColorization?

> `optional` **bracketPairColorization?**: `Partial`\<[`BracketPairColorizationOptions`](BracketPairColorizationOptions.md)\>

Defined in: common/config/editorOptions.ts:445

#### Inherited from

`Partial.bracketPairColorization`

***

### breadcrumbs?

> `optional` **breadcrumbs?**: [`MonoBreadcrumbsOptions`](MonoBreadcrumbsOptions.md)

Defined in: common/config/editorOptions.ts:397

#### Inherited from

`Partial.breadcrumbs`

***

### codeLens?

> `optional` **codeLens?**: `boolean`

Defined in: common/config/editorOptions.ts:343

#### Inherited from

`Partial.codeLens`

***

### codeLensFontFamily?

> `optional` **codeLensFontFamily?**: `string`

Defined in: common/config/editorOptions.ts:345

#### Inherited from

`Partial.codeLensFontFamily`

***

### codeLensFontSize?

> `optional` **codeLensFontSize?**: `number`

Defined in: common/config/editorOptions.ts:344

#### Inherited from

`Partial.codeLensFontSize`

***

### colorDecorators?

> `optional` **colorDecorators?**: `boolean`

Defined in: common/config/editorOptions.ts:408

#### Inherited from

`Partial.colorDecorators`

***

### colorDecoratorsOpenOnHover?

> `optional` **colorDecoratorsOpenOnHover?**: `boolean`

Defined in: common/config/editorOptions.ts:409

#### Inherited from

`Partial.colorDecoratorsOpenOnHover`

***

### colorDecoratorsRules?

> `optional` **colorDecoratorsRules?**: [`ColorDecoratorRules`](ColorDecoratorRules.md)

Defined in: common/config/editorOptions.ts:410

#### Inherited from

`Partial.colorDecoratorsRules`

***

### compactMode?

> `optional` **compactMode?**: `boolean`

Defined in: browser/diff/diffTypes.ts:69

Compact UI mode.

***

### contextMenu?

> `optional` **contextMenu?**: `MonoContextMenuOptions`

Defined in: common/config/editorOptions.ts:427

#### Inherited from

`Partial.contextMenu`

***

### cursorBlinking?

> `optional` **cursorBlinking?**: [`CursorBlinkingMode`](../type-aliases/CursorBlinkingMode.md)

Defined in: common/config/editorOptions.ts:335

#### Inherited from

`Partial.cursorBlinking`

***

### cursorSmoothCaretAnimation?

> `optional` **cursorSmoothCaretAnimation?**: [`CursorSmoothCaretAnimationMode`](../type-aliases/CursorSmoothCaretAnimationMode.md)

Defined in: common/config/editorOptions.ts:338

#### Inherited from

`Partial.cursorSmoothCaretAnimation`

***

### cursorStyle?

> `optional` **cursorStyle?**: [`CursorStyleMode`](../type-aliases/CursorStyleMode.md)

Defined in: common/config/editorOptions.ts:333

#### Inherited from

`Partial.cursorStyle`

***

### cursorSurroundingLines?

> `optional` **cursorSurroundingLines?**: `number`

Defined in: common/config/editorOptions.ts:336

#### Inherited from

`Partial.cursorSurroundingLines`

***

### cursorSurroundingLinesStyle?

> `optional` **cursorSurroundingLinesStyle?**: [`CursorSurroundingLinesStyleMode`](../type-aliases/CursorSurroundingLinesStyleMode.md)

Defined in: common/config/editorOptions.ts:337

#### Inherited from

`Partial.cursorSurroundingLinesStyle`

***

### cursorWidth?

> `optional` **cursorWidth?**: `number`

Defined in: common/config/editorOptions.ts:334

#### Inherited from

`Partial.cursorWidth`

***

### defaultFormatter?

> `optional` **defaultFormatter?**: `string`

Defined in: common/config/editorOptions.ts:324

#### Inherited from

`Partial.defaultFormatter`

***

### detectIndentation?

> `optional` **detectIndentation?**: `boolean`

Defined in: common/config/editorOptions.ts:317

#### Inherited from

`Partial.detectIndentation`

***

### diagnostics?

> `optional` **diagnostics?**: `object`

Defined in: common/config/editorOptions.ts:420

#### popup?

> `optional` **popup?**: `"off"` \| `"click"` \| `"hover"`

#### underlineStyle?

> `optional` **underlineStyle?**: [`DiagnosticUnderlineStyle`](../type-aliases/DiagnosticUnderlineStyle.md)

#### Inherited from

[`MonoEditorOptions`](MonoEditorOptions.md).[`diagnostics`](MonoEditorOptions.md#diagnostics)

***

### diffAlgorithm?

> `optional` **diffAlgorithm?**: `"advanced"` \| `"legacy"`

Defined in: browser/diff/diffTypes.ts:57

Diff algorithm selector. Default `'advanced'`.

***

### diffWordWrap?

> `optional` **diffWordWrap?**: `"off"` \| `"on"` \| `"inherit"`

Defined in: browser/diff/diffTypes.ts:65

Word wrap mode for diff editors.

***

### dynamicCaretColor?

> `optional` **dynamicCaretColor?**: `boolean`

Defined in: common/config/editorOptions.ts:407

#### Inherited from

`Partial.dynamicCaretColor`

***

### emptySelectionClipboard?

> `optional` **emptySelectionClipboard?**: `boolean`

Defined in: common/config/editorOptions.ts:321

#### Inherited from

`Partial.emptySelectionClipboard`

***

### enableSplitViewResizing?

> `optional` **enableSplitViewResizing?**: `boolean`

Defined in: browser/diff/diffTypes.ts:39

Allow dragging the split divider between panes. Default `true`.

***

### errorLens?

> `optional` **errorLens?**: `boolean` \| [`MonoErrorLensOptions`](MonoErrorLensOptions.md)

Defined in: common/config/editorOptions.ts:346

#### Inherited from

`Partial.errorLens`

***

### experimental?

> `optional` **experimental?**: `object`

Defined in: browser/diff/diffTypes.ts:61

Experimental diff features (e.g. move detection).

#### showMoves?

> `optional` **showMoves?**: `boolean`

***

### folding?

> `optional` **folding?**: `boolean` \| [`MonoFoldingOptions`](MonoFoldingOptions.md)

Defined in: common/config/editorOptions.ts:389

#### Inherited from

`Partial.folding`

***

### foldingHighlight?

> `optional` **foldingHighlight?**: `boolean`

Defined in: common/config/editorOptions.ts:391

#### Inherited from

`Partial.foldingHighlight`

***

### foldingImportsByDefault?

> `optional` **foldingImportsByDefault?**: `boolean`

Defined in: common/config/editorOptions.ts:392

#### Inherited from

`Partial.foldingImportsByDefault`

***

### foldingStrategy?

> `optional` **foldingStrategy?**: [`FoldingStrategy`](../type-aliases/FoldingStrategy.md)

Defined in: common/config/editorOptions.ts:390

#### Inherited from

`Partial.foldingStrategy`

***

### fontFamily?

> `optional` **fontFamily?**: `string`

Defined in: common/config/editorOptions.ts:309

#### Inherited from

`Partial.fontFamily`

***

### fontLigatures?

> `optional` **fontLigatures?**: `string` \| `boolean`

Defined in: common/config/editorOptions.ts:312

#### Inherited from

`Partial.fontLigatures`

***

### fontSize?

> `optional` **fontSize?**: `number`

Defined in: common/config/editorOptions.ts:310

#### Inherited from

`Partial.fontSize`

***

### fontWeight?

> `optional` **fontWeight?**: `string` \| `number`

Defined in: common/config/editorOptions.ts:311

#### Inherited from

`Partial.fontWeight`

***

### formatOnPaste?

> `optional` **formatOnPaste?**: `boolean`

Defined in: common/config/editorOptions.ts:322

#### Inherited from

`Partial.formatOnPaste`

***

### formatOnType?

> `optional` **formatOnType?**: `boolean`

Defined in: common/config/editorOptions.ts:323

#### Inherited from

`Partial.formatOnType`

***

### glyphMargin?

> `optional` **glyphMargin?**: `boolean`

Defined in: common/config/editorOptions.ts:327

#### Inherited from

`Partial.glyphMargin`

***

### guides?

> `optional` **guides?**: `object`

Defined in: common/config/editorOptions.ts:398

#### bracketPairs?

> `optional` **bracketPairs?**: `BracketPairGuidesMode`

#### bracketPairsHorizontal?

> `optional` **bracketPairsHorizontal?**: `BracketPairGuidesMode`

#### highlightActiveIndentation?

> `optional` **highlightActiveIndentation?**: `boolean`

#### indentation?

> `optional` **indentation?**: `boolean`

#### Inherited from

[`MonoEditorOptions`](MonoEditorOptions.md).[`guides`](MonoEditorOptions.md#guides)

***

### hideUnchangedRegions?

> `optional` **hideUnchangedRegions?**: [`IHideUnchangedRegionsOptions`](IHideUnchangedRegionsOptions.md)

Defined in: browser/diff/diffTypes.ts:59

Collapse long unchanged regions (Monaco-compatible). Default disabled.

***

### hover?

> `optional` **hover?**: `object`

Defined in: common/config/editorOptions.ts:411

#### above?

> `optional` **above?**: `boolean`

#### delay?

> `optional` **delay?**: `number`

#### enabled?

> `optional` **enabled?**: `boolean`

#### hidingDelay?

> `optional` **hidingDelay?**: `number`

#### openOnMouseHover?

> `optional` **openOnMouseHover?**: `boolean`

#### sticky?

> `optional` **sticky?**: `boolean`

#### trigger?

> `optional` **trigger?**: `"off"` \| `"click"` \| `"hover"`

#### Inherited from

[`MonoEditorOptions`](MonoEditorOptions.md).[`hover`](MonoEditorOptions.md#hover)

***

### ignoreTrimWhitespace?

> `optional` **ignoreTrimWhitespace?**: `boolean`

Defined in: browser/diff/diffTypes.ts:41

Ignore leading and trailing whitespace differences. Default `true`.

***

### indentSize?

> `optional` **indentSize?**: `IndentSizeMode`

Defined in: common/config/editorOptions.ts:315

#### Inherited from

`Partial.indentSize`

***

### inlayHints?

> `optional` **inlayHints?**: `object`

Defined in: common/config/editorOptions.ts:428

#### enabled?

> `optional` **enabled?**: `boolean`

#### fontFamily?

> `optional` **fontFamily?**: `string`

#### fontSize?

> `optional` **fontSize?**: `number`

#### onClick?

> `optional` **onClick?**: `"none"` \| `"placeCursor"` \| `"bubble"`

#### padding?

> `optional` **padding?**: `boolean`

#### Inherited from

[`MonoEditorOptions`](MonoEditorOptions.md).[`inlayHints`](MonoEditorOptions.md#inlayhints)

***

### inlineBreakpointPx?

> `optional` **inlineBreakpointPx?**: `number`

Defined in: browser/diff/diffTypes.ts:35

Back-compat alias for `renderSideBySideInlineBreakpoint`.

***

### inlineSuggest?

> `optional` **inlineSuggest?**: `object`

Defined in: common/config/editorOptions.ts:435

#### debounceMs?

> `optional` **debounceMs?**: `number`

#### enabled?

> `optional` **enabled?**: `boolean`

#### italic?

> `optional` **italic?**: `boolean`

#### showToolbar?

> `optional` **showToolbar?**: `"always"` \| `"never"` \| `"touch"` \| `"onHover"`

#### Inherited from

[`MonoEditorOptions`](MonoEditorOptions.md).[`inlineSuggest`](MonoEditorOptions.md#inlinesuggest)

***

### insertSpaces?

> `optional` **insertSpaces?**: `boolean`

Defined in: common/config/editorOptions.ts:316

#### Inherited from

`Partial.insertSpaces`

***

### isInEmbeddedEditor?

> `optional` **isInEmbeddedEditor?**: `boolean`

Defined in: browser/diff/diffTypes.ts:67

Hint that diff editor is embedded in a smaller widget.

***

### language?

> `optional` **language?**: `string`

Defined in: common/config/editorOptions.ts:306

#### Inherited from

`Partial.language`

***

### lightbulb?

> `optional` **lightbulb?**: `object`

Defined in: common/config/editorOptions.ts:424

#### enabled?

> `optional` **enabled?**: `LightbulbEnabledMode`

#### Inherited from

[`MonoEditorOptions`](MonoEditorOptions.md).[`lightbulb`](MonoEditorOptions.md#lightbulb)

***

### lineHeight?

> `optional` **lineHeight?**: `number`

Defined in: common/config/editorOptions.ts:313

#### Inherited from

`Partial.lineHeight`

***

### lineHighlightStyle?

> `optional` **lineHighlightStyle?**: [`LineHighlightStyleMode`](../type-aliases/LineHighlightStyleMode.md)

Defined in: common/config/editorOptions.ts:332

#### Inherited from

`Partial.lineHighlightStyle`

***

### lineNumbers?

> `optional` **lineNumbers?**: [`MonoLineNumbers`](../type-aliases/MonoLineNumbers.md)

Defined in: common/config/editorOptions.ts:325

#### Inherited from

`Partial.lineNumbers`

***

### lineNumbersMinChars?

> `optional` **lineNumbersMinChars?**: `number`

Defined in: common/config/editorOptions.ts:326

#### Inherited from

`Partial.lineNumbersMinChars`

***

### linkedEditing?

> `optional` **linkedEditing?**: `boolean`

Defined in: common/config/editorOptions.ts:342

#### Inherited from

`Partial.linkedEditing`

***

### links?

> `optional` **links?**: `boolean`

Defined in: common/config/editorOptions.ts:444

#### Inherited from

`Partial.links`

***

### localize?

> `optional` **localize?**: (`message`) => `string`

Defined in: common/config/editorOptions.ts:452

Optional UI string localizer injected by the host application.

#### Parameters

##### message

`string`

#### Returns

`string`

#### Inherited from

[`MonoEditorOptions`](MonoEditorOptions.md).[`localize`](MonoEditorOptions.md#localize)

***

### matchBrackets?

> `optional` **matchBrackets?**: `"always"` \| `"never"` \| `"near"`

Defined in: common/config/editorOptions.ts:404

#### Inherited from

`Partial.matchBrackets`

***

### maxComputationTime?

> `optional` **maxComputationTime?**: `number`

Defined in: browser/diff/diffTypes.ts:53

Max diff computation time in ms before setting `quitEarly`. Default `5000`.

***

### maxFileSize?

> `optional` **maxFileSize?**: `number`

Defined in: browser/diff/diffTypes.ts:55

Max file size in MB before skipping full diff. Default `50`.

***

### maxTokenizationLineLength?

> `optional` **maxTokenizationLineLength?**: `number`

Defined in: common/config/editorOptions.ts:446

#### Inherited from

`Partial.maxTokenizationLineLength`

***

### minimap?

> `optional` **minimap?**: `MonoMinimapOptions`

Defined in: common/config/editorOptions.ts:447

#### Inherited from

`Partial.minimap`

***

### mobileQuickKeys?

> `optional` **mobileQuickKeys?**: `boolean` \| [`MonoMobileQuickKeysOptions`](MonoMobileQuickKeysOptions.md)

Defined in: common/config/editorOptions.ts:348

#### Inherited from

`Partial.mobileQuickKeys`

***

### model?

> `optional` **model?**: [`IMonoTextModel`](IMonoTextModel.md)

Defined in: common/config/editorOptions.ts:448

#### Inherited from

`Partial.model`

***

### modifiedEditorOptions?

> `optional` **modifiedEditorOptions?**: `Partial`\<[`MonoEditorOptions`](MonoEditorOptions.md)\>

Defined in: browser/diff/diffTypes.ts:75

Extra editor options applied exclusively to the modified (right) MonoEditor.

***

### multiCursorLimit?

> `optional` **multiCursorLimit?**: `number`

Defined in: common/config/editorOptions.ts:341

#### Inherited from

`Partial.multiCursorLimit`

***

### multiCursorModifier?

> `optional` **multiCursorModifier?**: [`MultiCursorModifierMode`](../type-aliases/MultiCursorModifierMode.md)

Defined in: common/config/editorOptions.ts:339

#### Inherited from

`Partial.multiCursorModifier`

***

### multiCursorPaste?

> `optional` **multiCursorPaste?**: [`MultiCursorPasteMode`](../type-aliases/MultiCursorPasteMode.md)

Defined in: common/config/editorOptions.ts:340

#### Inherited from

`Partial.multiCursorPaste`

***

### occurrencesHighlight?

> `optional` **occurrencesHighlight?**: `boolean`

Defined in: common/config/editorOptions.ts:405

#### Inherited from

`Partial.occurrencesHighlight`

***

### originalEditable?

> `optional` **originalEditable?**: `boolean`

Defined in: browser/diff/diffTypes.ts:45

Allow editing the original (left) editor. Default `false`.

***

### originalEditorOptions?

> `optional` **originalEditorOptions?**: `Partial`\<[`MonoEditorOptions`](MonoEditorOptions.md)\>

Defined in: browser/diff/diffTypes.ts:73

Extra editor options applied exclusively to the original (left) MonoEditor.

***

### overscan?

> `optional` **overscan?**: `number`

Defined in: common/config/editorOptions.ts:352

#### Inherited from

`Partial.overscan`

***

### pinchZoom?

> `optional` **pinchZoom?**: `boolean`

Defined in: common/config/editorOptions.ts:347

#### Inherited from

`Partial.pinchZoom`

***

### quickNav?

> `optional` **quickNav?**: [`MonoQuickNavOptions`](MonoQuickNavOptions.md)

Defined in: common/config/editorOptions.ts:396

#### Inherited from

`Partial.quickNav`

***

### quickSuggestions?

> `optional` **quickSuggestions?**: `boolean` \| \{ `comments?`: `boolean` \| `"off"` \| `"on"`; `other?`: `boolean` \| `"off"` \| `"on"`; `strings?`: `boolean` \| `"off"` \| `"on"`; \}

Defined in: common/config/editorOptions.ts:357

#### Inherited from

[`MonoEditorOptions`](MonoEditorOptions.md).[`quickSuggestions`](MonoEditorOptions.md#quicksuggestions)

***

### quickSuggestionsDelay?

> `optional` **quickSuggestionsDelay?**: `number`

Defined in: common/config/editorOptions.ts:364

#### Inherited from

`Partial.quickSuggestionsDelay`

***

### readOnly?

> `optional` **readOnly?**: `boolean`

Defined in: browser/diff/diffTypes.ts:47

Make modified (right) editor read-only. Default `false` (editable by default).

#### Overrides

`Partial.readOnly`

***

### readOnlyMessage?

> `optional` **readOnlyMessage?**: `ReadOnlyMessageOption`

Defined in: common/config/editorOptions.ts:308

#### Inherited from

`Partial.readOnlyMessage`

***

### renderControlCharacters?

> `optional` **renderControlCharacters?**: `boolean`

Defined in: common/config/editorOptions.ts:329

#### Inherited from

`Partial.renderControlCharacters`

***

### renderIndicators?

> `optional` **renderIndicators?**: `boolean`

Defined in: browser/diff/diffTypes.ts:43

Show `+` / `−` gutter indicators on changed lines. Default `true`.

***

### renderLineHighlight?

> `optional` **renderLineHighlight?**: [`RenderLineHighlightMode`](../type-aliases/RenderLineHighlightMode.md)

Defined in: common/config/editorOptions.ts:331

#### Inherited from

`Partial.renderLineHighlight`

***

### renderMarginRevertIcon?

> `optional` **renderMarginRevertIcon?**: `boolean`

Defined in: browser/diff/diffTypes.ts:51

Show margin revert arrows to revert individual hunks into modified editor. Default `true`.

***

### renderOverviewRuler?

> `optional` **renderOverviewRuler?**: `boolean`

Defined in: browser/diff/diffTypes.ts:49

Show overview ruler diff ticks. Default `true`.

***

### renderSideBySide?

> `optional` **renderSideBySide?**: `boolean`

Defined in: browser/diff/diffTypes.ts:31

Force side-by-side (`true`) or inline unified (`false`). Default: auto-responsive (`width >= 900`).

***

### renderSideBySideInlineBreakpoint?

> `optional` **renderSideBySideInlineBreakpoint?**: `number`

Defined in: browser/diff/diffTypes.ts:33

Viewport width breakpoint (px) below which auto mode switches to inline diff (Monaco default `900`).

***

### renderWhitespace?

> `optional` **renderWhitespace?**: [`RenderWhitespaceMode`](../type-aliases/RenderWhitespaceMode.md)

Defined in: common/config/editorOptions.ts:328

#### Inherited from

`Partial.renderWhitespace`

***

### rulers?

> `optional` **rulers?**: readonly `number`[]

Defined in: common/config/editorOptions.ts:330

#### Inherited from

`Partial.rulers`

***

### scrollbar?

> `optional` **scrollbar?**: `OverlayScrollbarOptions`

Defined in: common/config/editorOptions.ts:406

#### Inherited from

`Partial.scrollbar`

***

### scrollBeyondLastLine?

> `optional` **scrollBeyondLastLine?**: `boolean`

Defined in: common/config/editorOptions.ts:356

#### Inherited from

`Partial.scrollBeyondLastLine`

***

### selectWholeUrl?

> `optional` **selectWholeUrl?**: `boolean`

Defined in: common/config/editorOptions.ts:395

#### Inherited from

`Partial.selectWholeUrl`

***

### semanticHighlighting?

> `optional` **semanticHighlighting?**: `object`

Defined in: common/config/editorOptions.ts:441

#### enabled?

> `optional` **enabled?**: `boolean`

#### Inherited from

[`MonoEditorOptions`](MonoEditorOptions.md).[`semanticHighlighting`](MonoEditorOptions.md#semantichighlighting)

***

### showFoldingControls?

> `optional` **showFoldingControls?**: `ShowFoldingControlsMode`

Defined in: common/config/editorOptions.ts:393

#### Inherited from

`Partial.showFoldingControls`

***

### showUnused?

> `optional` **showUnused?**: `boolean`

Defined in: common/config/editorOptions.ts:394

#### Inherited from

`Partial.showUnused`

***

### signatureHelp?

> `optional` **signatureHelp?**: `object`

Defined in: common/config/editorOptions.ts:376

#### cycle?

> `optional` **cycle?**: `boolean`

#### enabled?

> `optional` **enabled?**: `boolean`

#### trigger?

> `optional` **trigger?**: `"auto"` \| `"manual"`

#### Inherited from

[`MonoEditorOptions`](MonoEditorOptions.md).[`signatureHelp`](MonoEditorOptions.md#signaturehelp)

***

### snippetSuggestions?

> `optional` **snippetSuggestions?**: `SnippetSuggestionsMode`

Defined in: common/config/editorOptions.ts:373

#### Inherited from

`Partial.snippetSuggestions`

***

### stickyScroll?

> `optional` **stickyScroll?**: [`MonoStickyScrollOptions`](MonoStickyScrollOptions.md)

Defined in: common/config/editorOptions.ts:354

#### Inherited from

`Partial.stickyScroll`

***

### stickyTabStops?

> `optional` **stickyTabStops?**: `boolean`

Defined in: common/config/editorOptions.ts:319

#### Inherited from

`Partial.stickyTabStops`

***

### suggest?

> `optional` **suggest?**: `MonoSuggestOptions`

Defined in: common/config/editorOptions.ts:375

#### Inherited from

`Partial.suggest`

***

### suggestFontSize?

> `optional` **suggestFontSize?**: `number`

Defined in: common/config/editorOptions.ts:369

#### Inherited from

`Partial.suggestFontSize`

***

### suggestLineHeight?

> `optional` **suggestLineHeight?**: `number`

Defined in: common/config/editorOptions.ts:370

#### Inherited from

`Partial.suggestLineHeight`

***

### suggestMatchOnWordStartOnly?

> `optional` **suggestMatchOnWordStartOnly?**: `boolean`

Defined in: common/config/editorOptions.ts:371

#### Inherited from

`Partial.suggestMatchOnWordStartOnly`

***

### suggestOnTriggerCharacters?

> `optional` **suggestOnTriggerCharacters?**: `boolean`

Defined in: common/config/editorOptions.ts:365

#### Inherited from

`Partial.suggestOnTriggerCharacters`

***

### suggestSelection?

> `optional` **suggestSelection?**: `SuggestSelectionMode`

Defined in: common/config/editorOptions.ts:368

#### Inherited from

`Partial.suggestSelection`

***

### tabCompletion?

> `optional` **tabCompletion?**: `TabCompletionMode`

Defined in: common/config/editorOptions.ts:374

#### Inherited from

`Partial.tabCompletion`

***

### tabSize?

> `optional` **tabSize?**: `number`

Defined in: common/config/editorOptions.ts:314

#### Inherited from

`Partial.tabSize`

***

### theme?

> `optional` **theme?**: `Partial`\<[`MonoEditorTheme`](MonoEditorTheme.md)\>

Defined in: common/config/editorOptions.ts:351

#### Inherited from

`Partial.theme`

***

### toolbar?

> `optional` **toolbar?**: `boolean`

Defined in: browser/diff/diffTypes.ts:71

Show touch-friendly Prev / Next / Inline toolbar header. Default `true`.

***

### trimAutoWhitespace?

> `optional` **trimAutoWhitespace?**: `boolean`

Defined in: common/config/editorOptions.ts:318

#### Inherited from

`Partial.trimAutoWhitespace`

***

### undoGroupIdleMs?

> `optional` **undoGroupIdleMs?**: `number`

Defined in: common/config/editorOptions.ts:353

#### Inherited from

`Partial.undoGroupIdleMs`

***

### uri?

> `optional` **uri?**: `string` \| [`Uri`](../classes/Uri.md)

Defined in: common/config/editorOptions.ts:450

Optional model URI (e.g. `Uri.file(filePath)`) when creating an editor without an external model.

#### Inherited from

`Partial.uri`

***

### useInlineViewWhenSpaceIsLimited?

> `optional` **useInlineViewWhenSpaceIsLimited?**: `boolean`

Defined in: browser/diff/diffTypes.ts:37

Automatically switch to inline view when container width is below breakpoint. Default `true`.

***

### useTabStops?

> `optional` **useTabStops?**: `boolean`

Defined in: common/config/editorOptions.ts:320

#### Inherited from

`Partial.useTabStops`

***

### value?

> `optional` **value?**: `string`

Defined in: common/config/editorOptions.ts:305

#### Inherited from

`Partial.value`

***

### wordBasedSuggestions?

> `optional` **wordBasedSuggestions?**: `WordBasedSuggestionsMode`

Defined in: common/config/editorOptions.ts:372

#### Inherited from

`Partial.wordBasedSuggestions`

***

### wordWrap?

> `optional` **wordWrap?**: [`WordWrapMode`](../type-aliases/WordWrapMode.md)

Defined in: common/config/editorOptions.ts:386

#### Inherited from

`Partial.wordWrap`

***

### wordWrapColumn?

> `optional` **wordWrapColumn?**: `number`

Defined in: common/config/editorOptions.ts:387

#### Inherited from

`Partial.wordWrapColumn`

***

### wrappingIndent?

> `optional` **wrappingIndent?**: [`WrappingIndentMode`](../type-aliases/WrappingIndentMode.md)

Defined in: common/config/editorOptions.ts:388

#### Inherited from

`Partial.wrappingIndent`
