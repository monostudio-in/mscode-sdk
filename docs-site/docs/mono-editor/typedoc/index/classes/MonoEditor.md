# Class: MonoEditor

Defined in: browser/editor/MonoEditor.ts:52

Thin Monaco-style composition root (<= 400 lines).

## Implements

- [`IMonoEditor`](../interfaces/IMonoEditor.md)

## Constructors

### Constructor

> **new MonoEditor**(`host`, `options?`): `MonoEditor`

Defined in: browser/editor/MonoEditor.ts:71

#### Parameters

##### host

`HTMLElement`

##### options?

[`MonoEditorOptions`](../interfaces/MonoEditorOptions.md) = `{}`

#### Returns

`MonoEditor`

## Methods

### acceptGhostText()

> **acceptGhostText**(): `boolean`

Defined in: browser/editor/MonoEditor.ts:362

#### Returns

`boolean`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`acceptGhostText`](../interfaces/IMonoEditor.md#acceptghosttext)

***

### acceptGhostTextLine()

> **acceptGhostTextLine**(): `boolean`

Defined in: browser/editor/MonoEditor.ts:364

#### Returns

`boolean`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`acceptGhostTextLine`](../interfaces/IMonoEditor.md#acceptghosttextline)

***

### acceptGhostTextWord()

> **acceptGhostTextWord**(): `boolean`

Defined in: browser/editor/MonoEditor.ts:363

#### Returns

`boolean`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`acceptGhostTextWord`](../interfaces/IMonoEditor.md#acceptghosttextword)

***

### addAction()

> **addAction**(`action`): `MonoDisposable`

Defined in: browser/editor/MonoEditor.ts:323

#### Parameters

##### action

[`MonoAction`](../interfaces/MonoAction.md)

#### Returns

`MonoDisposable`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`addAction`](../interfaces/IMonoEditor.md#addaction)

***

### addContentWidget()

> **addContentWidget**(`w`): `void`

Defined in: browser/editor/MonoEditor.ts:255

#### Parameters

##### w

[`IContentWidget`](../interfaces/IContentWidget.md)

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`addContentWidget`](../interfaces/IMonoEditor.md#addcontentwidget)

***

### addContextMenuItem()

> **addContextMenuItem**(`i`): `void`

Defined in: browser/editor/MonoEditor.ts:341

#### Parameters

##### i

[`MonoMenuItem`](../interfaces/MonoMenuItem.md)

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`addContextMenuItem`](../interfaces/IMonoEditor.md#addcontextmenuitem)

***

### addKeybinding()

> **addKeybinding**(`b`): () => `void`

Defined in: browser/editor/MonoEditor.ts:346

#### Parameters

##### b

[`MonoKeybinding`](../interfaces/MonoKeybinding.md)

#### Returns

() => `void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`addKeybinding`](../interfaces/IMonoEditor.md#addkeybinding)

***

### addOverlayWidget()

> **addOverlayWidget**(`w`): `void`

Defined in: browser/editor/MonoEditor.ts:258

#### Parameters

##### w

[`IOverlayWidget`](../interfaces/IOverlayWidget.md)

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`addOverlayWidget`](../interfaces/IMonoEditor.md#addoverlaywidget)

***

### blur()

> **blur**(): `void`

Defined in: browser/editor/MonoEditor.ts:266

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`blur`](../interfaces/IMonoEditor.md#blur)

***

### changeViewZones()

> **changeViewZones**(`cb`): `void`

Defined in: browser/editor/MonoEditor.ts:261

#### Parameters

##### cb

(`a`) => `void`

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`changeViewZones`](../interfaces/IMonoEditor.md#changeviewzones)

***

### clearGhostTexts()

> **clearGhostTexts**(`owner?`): `void`

Defined in: browser/editor/MonoEditor.ts:360

#### Parameters

##### owner?

`string`

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`clearGhostTexts`](../interfaces/IMonoEditor.md#clearghosttexts)

***

### createContextKey()

> **createContextKey**\<`T`\>(`k`, `v`): [`IContextKey`](../interfaces/IContextKey.md)\<`T`\>

Defined in: browser/editor/MonoEditor.ts:335

#### Type Parameters

##### T

`T` = `string` \| `number` \| `boolean`

#### Parameters

##### k

`string`

##### v

`T`

#### Returns

[`IContextKey`](../interfaces/IContextKey.md)\<`T`\>

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`createContextKey`](../interfaces/IMonoEditor.md#createcontextkey)

***

### createDecorationsCollection()

> **createDecorationsCollection**(`d?`): [`IEditorDecorationsCollection`](../interfaces/IEditorDecorationsCollection.md)

Defined in: browser/editor/MonoEditor.ts:337

#### Parameters

##### d?

[`IModelDeltaDecoration`](../interfaces/IModelDeltaDecoration.md)[]

#### Returns

[`IEditorDecorationsCollection`](../interfaces/IEditorDecorationsCollection.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`createDecorationsCollection`](../interfaces/IMonoEditor.md#createdecorationscollection)

***

### deltaDecorations()

> **deltaDecorations**(`o`, `n`): `string`[]

Defined in: browser/editor/MonoEditor.ts:336

#### Parameters

##### o

`string`[]

##### n

[`IModelDeltaDecoration`](../interfaces/IModelDeltaDecoration.md)[]

#### Returns

`string`[]

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`deltaDecorations`](../interfaces/IMonoEditor.md#deltadecorations)

***

### dismissGhostText()

> **dismissGhostText**(): `void`

Defined in: browser/editor/MonoEditor.ts:367

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`dismissGhostText`](../interfaces/IMonoEditor.md#dismissghosttext)

***

### dispose()

> **dispose**(): `void`

Defined in: browser/editor/MonoEditor.ts:372

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`dispose`](../interfaces/IMonoEditor.md#dispose)

***

### executeCommand()

> **executeCommand**(`id`, ...`args`): `Promise`\<`unknown`\>

Defined in: browser/editor/MonoEditor.ts:325

#### Parameters

##### id

`string`

##### args

...`unknown`[]

#### Returns

`Promise`\<`unknown`\>

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`executeCommand`](../interfaces/IMonoEditor.md#executecommand)

***

### executeEdits()

> **executeEdits**(`source`, `edits`, `endCursorState?`): `boolean`

Defined in: browser/editor/MonoEditor.ts:206

#### Parameters

##### source

`string`

##### edits

[`IIdentifiedSingleEditOperation`](../interfaces/IIdentifiedSingleEditOperation.md)[]

##### endCursorState?

[`ISelection`](../interfaces/ISelection.md)[] \| [`ICursorStateComputer`](../type-aliases/ICursorStateComputer.md)

#### Returns

`boolean`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`executeEdits`](../interfaces/IMonoEditor.md#executeedits)

***

### focus()

> **focus**(): `void`

Defined in: browser/editor/MonoEditor.ts:265

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`focus`](../interfaces/IMonoEditor.md#focus)

***

### foldAll()

> **foldAll**(): `void`

Defined in: browser/editor/MonoEditor.ts:356

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`foldAll`](../interfaces/IMonoEditor.md#foldall)

***

### getAction()

> **getAction**(`id`): [`IMonoEditorAction`](../interfaces/IMonoEditorAction.md)

Defined in: browser/editor/MonoEditor.ts:330

#### Parameters

##### id

`string`

#### Returns

[`IMonoEditorAction`](../interfaces/IMonoEditorAction.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`getAction`](../interfaces/IMonoEditor.md#getaction)

***

### getAlternativeVersionId()

> **getAlternativeVersionId**(): `number`

Defined in: browser/editor/MonoEditor.ts:188

#### Returns

`number`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`getAlternativeVersionId`](../interfaces/IMonoEditor.md#getalternativeversionid)

***

### getBottomForLineNumber()

> **getBottomForLineNumber**(`ln`): `number`

Defined in: browser/editor/MonoEditor.ts:252

#### Parameters

##### ln

`number`

#### Returns

`number`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`getBottomForLineNumber`](../interfaces/IMonoEditor.md#getbottomforlinenumber)

***

### getBreadcrumbs()

> **getBreadcrumbs**(): [`IBreadcrumbsModel`](../interfaces/IBreadcrumbsModel.md)

Defined in: browser/editor/MonoEditor.ts:370

#### Returns

[`IBreadcrumbsModel`](../interfaces/IBreadcrumbsModel.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`getBreadcrumbs`](../interfaces/IMonoEditor.md#getbreadcrumbs)

***

### getCommandsForPalette()

> **getCommandsForPalette**(`filter?`): [`MonoPaletteCommandItem`](../interfaces/MonoPaletteCommandItem.md)[]

Defined in: browser/editor/MonoEditor.ts:332

#### Parameters

##### filter?

`string`

#### Returns

[`MonoPaletteCommandItem`](../interfaces/MonoPaletteCommandItem.md)[]

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`getCommandsForPalette`](../interfaces/IMonoEditor.md#getcommandsforpalette)

***

### getContainerDomNode()

> **getContainerDomNode**(): `HTMLElement`

Defined in: browser/editor/MonoEditor.ts:174

#### Returns

`HTMLElement`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`getContainerDomNode`](../interfaces/IMonoEditor.md#getcontainerdomnode)

***

### getContentHeight()

> **getContentHeight**(): `number`

Defined in: browser/editor/MonoEditor.ts:245

#### Returns

`number`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`getContentHeight`](../interfaces/IMonoEditor.md#getcontentheight)

***

### getContentWidth()

> **getContentWidth**(): `number`

Defined in: browser/editor/MonoEditor.ts:246

#### Returns

`number`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`getContentWidth`](../interfaces/IMonoEditor.md#getcontentwidth)

***

### getContribution()

> **getContribution**\<`T`\>(`id`): `T`

Defined in: browser/editor/MonoEditor.ts:175

#### Type Parameters

##### T

`T` *extends* [`IEditorContribution`](../interfaces/IEditorContribution.md)

#### Parameters

##### id

`string`

#### Returns

`T`

***

### getDocumentSymbols()

> **getDocumentSymbols**(): `Promise`\<[`DocumentSymbol`](../interfaces/DocumentSymbol.md)[]\>

Defined in: browser/editor/MonoEditor.ts:368

#### Returns

`Promise`\<[`DocumentSymbol`](../interfaces/DocumentSymbol.md)[]\>

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`getDocumentSymbols`](../interfaces/IMonoEditor.md#getdocumentsymbols)

***

### getDomNode()

> **getDomNode**(): `HTMLDivElement`

Defined in: browser/editor/MonoEditor.ts:173

#### Returns

`HTMLDivElement`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`getDomNode`](../interfaces/IMonoEditor.md#getdomnode)

***

### getEditorType()

> **getEditorType**(): `string`

Defined in: browser/editor/MonoEditor.ts:172

#### Returns

`string`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`getEditorType`](../interfaces/IMonoEditor.md#geteditortype)

***

### getFoldedCount()

> **getFoldedCount**(): `number`

Defined in: browser/editor/MonoEditor.ts:354

#### Returns

`number`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`getFoldedCount`](../interfaces/IMonoEditor.md#getfoldedcount)

***

### getGhostTexts()

> **getGhostTexts**(`owner?`): readonly [`GhostTextItem`](../interfaces/GhostTextItem.md)[]

Defined in: browser/editor/MonoEditor.ts:361

#### Parameters

##### owner?

`string`

#### Returns

readonly [`GhostTextItem`](../interfaces/GhostTextItem.md)[]

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`getGhostTexts`](../interfaces/IMonoEditor.md#getghosttexts)

***

### getId()

> **getId**(): `string`

Defined in: browser/editor/MonoEditor.ts:171

#### Returns

`string`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`getId`](../interfaces/IMonoEditor.md#getid)

***

### getLanguageId()

> **getLanguageId**(): `string`

Defined in: browser/editor/MonoEditor.ts:182

#### Returns

`string`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`getLanguageId`](../interfaces/IMonoEditor.md#getlanguageid)

***

### getLayoutInfo()

> **getLayoutInfo**(): [`IEditorLayoutInfo`](../interfaces/IEditorLayoutInfo.md)

Defined in: browser/editor/MonoEditor.ts:248

#### Returns

[`IEditorLayoutInfo`](../interfaces/IEditorLayoutInfo.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`getLayoutInfo`](../interfaces/IMonoEditor.md#getlayoutinfo)

***

### getModel()

> **getModel**(): [`IMonoTextModel`](../interfaces/IMonoTextModel.md)

Defined in: browser/editor/MonoEditor.ts:190

#### Returns

[`IMonoTextModel`](../interfaces/IMonoTextModel.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`getModel`](../interfaces/IMonoEditor.md#getmodel)

***

### getModelMarkers()

> **getModelMarkers**(`f?`): [`IMarker`](../interfaces/IMarker.md)[]

Defined in: browser/editor/MonoEditor.ts:339

#### Parameters

##### f?

###### owner?

`string`

###### take?

`number`

#### Returns

[`IMarker`](../interfaces/IMarker.md)[]

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`getModelMarkers`](../interfaces/IMonoEditor.md#getmodelmarkers)

***

### getModelVersionId()

> **getModelVersionId**(): `number`

Defined in: browser/editor/MonoEditor.ts:187

#### Returns

`number`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`getModelVersionId`](../interfaces/IMonoEditor.md#getmodelversionid)

***

### getOffsetForColumn()

> **getOffsetForColumn**(`ln`, `col`): `number`

Defined in: browser/editor/MonoEditor.ts:253

#### Parameters

##### ln

`number`

##### col

`number`

#### Returns

`number`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`getOffsetForColumn`](../interfaces/IMonoEditor.md#getoffsetforcolumn)

***

### getOption()

> **getOption**\<`T`\>(`name`): `T`

Defined in: browser/editor/MonoEditor.ts:288

#### Type Parameters

##### T

`T` = `unknown`

#### Parameters

##### name

`string`

#### Returns

`T`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`getOption`](../interfaces/IMonoEditor.md#getoption)

***

### getOptions()

> **getOptions**(): `Readonly`\<[`MonoEditorOptions`](../interfaces/MonoEditorOptions.md)\>

Defined in: browser/editor/MonoEditor.ts:286

#### Returns

`Readonly`\<[`MonoEditorOptions`](../interfaces/MonoEditorOptions.md)\>

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`getOptions`](../interfaces/IMonoEditor.md#getoptions)

***

### getPaletteService()

> **getPaletteService**(): [`PaletteService`](PaletteService.md)

Defined in: browser/editor/MonoEditor.ts:333

#### Returns

[`PaletteService`](PaletteService.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`getPaletteService`](../interfaces/IMonoEditor.md#getpaletteservice)

***

### getPosition()

> **getPosition**(): [`IPosition`](../interfaces/IPosition.md)

Defined in: browser/editor/MonoEditor.ts:214

#### Returns

[`IPosition`](../interfaces/IPosition.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`getPosition`](../interfaces/IMonoEditor.md#getposition)

***

### getRawOptions()

> **getRawOptions**(): `object`

Defined in: browser/editor/MonoEditor.ts:287

#### Returns

##### acceptSuggestionOnCommitCharacter?

> `optional` **acceptSuggestionOnCommitCharacter?**: `boolean`

##### acceptSuggestionOnEnter?

> `optional` **acceptSuggestionOnEnter?**: `AcceptSuggestionOnEnterMode`

##### accessibilitySupport?

> `optional` **accessibilitySupport?**: `"auto"` \| `"off"` \| `"on"`

##### ariaLabel?

> `optional` **ariaLabel?**: `string`

##### autoClosingBrackets?

> `optional` **autoClosingBrackets?**: [`AutoClosingBehavior`](../type-aliases/AutoClosingBehavior.md)

##### autoClosingDelete?

> `optional` **autoClosingDelete?**: `AutoClosingDeleteMode`

##### autoClosingQuotes?

> `optional` **autoClosingQuotes?**: [`AutoClosingBehavior`](../type-aliases/AutoClosingBehavior.md)

##### autoIndent?

> `optional` **autoIndent?**: [`AutoIndentBehavior`](../type-aliases/AutoIndentBehavior.md)

##### autoSurround?

> `optional` **autoSurround?**: [`AutoSurroundBehavior`](../type-aliases/AutoSurroundBehavior.md)

##### bracketEnterIndent?

> `optional` **bracketEnterIndent?**: `boolean`

##### bracketPairColorization?

> `optional` **bracketPairColorization?**: `Partial`\<[`BracketPairColorizationOptions`](../interfaces/BracketPairColorizationOptions.md)\>

##### breadcrumbs?

> `optional` **breadcrumbs?**: [`MonoBreadcrumbsOptions`](../interfaces/MonoBreadcrumbsOptions.md)

##### codeLens?

> `optional` **codeLens?**: `boolean`

##### codeLensFontFamily?

> `optional` **codeLensFontFamily?**: `string`

##### codeLensFontSize?

> `optional` **codeLensFontSize?**: `number`

##### colorDecorators?

> `optional` **colorDecorators?**: `boolean`

##### colorDecoratorsOpenOnHover?

> `optional` **colorDecoratorsOpenOnHover?**: `boolean`

##### colorDecoratorsRules?

> `optional` **colorDecoratorsRules?**: [`ColorDecoratorRules`](../interfaces/ColorDecoratorRules.md)

##### contextMenu?

> `optional` **contextMenu?**: `MonoContextMenuOptions`

##### cursorBlinking?

> `optional` **cursorBlinking?**: [`CursorBlinkingMode`](../type-aliases/CursorBlinkingMode.md)

##### cursorSmoothCaretAnimation?

> `optional` **cursorSmoothCaretAnimation?**: [`CursorSmoothCaretAnimationMode`](../type-aliases/CursorSmoothCaretAnimationMode.md)

##### cursorStyle?

> `optional` **cursorStyle?**: [`CursorStyleMode`](../type-aliases/CursorStyleMode.md)

##### cursorSurroundingLines?

> `optional` **cursorSurroundingLines?**: `number`

##### cursorSurroundingLinesStyle?

> `optional` **cursorSurroundingLinesStyle?**: [`CursorSurroundingLinesStyleMode`](../type-aliases/CursorSurroundingLinesStyleMode.md)

##### cursorWidth?

> `optional` **cursorWidth?**: `number`

##### defaultFormatter?

> `optional` **defaultFormatter?**: `string`

##### detectIndentation?

> `optional` **detectIndentation?**: `boolean`

##### diagnostics?

> `optional` **diagnostics?**: `object`

###### diagnostics.popup?

> `optional` **popup?**: `"off"` \| `"click"` \| `"hover"`

###### diagnostics.underlineStyle?

> `optional` **underlineStyle?**: [`DiagnosticUnderlineStyle`](../type-aliases/DiagnosticUnderlineStyle.md)

##### dynamicCaretColor?

> `optional` **dynamicCaretColor?**: `boolean`

##### emptySelectionClipboard?

> `optional` **emptySelectionClipboard?**: `boolean`

##### errorLens?

> `optional` **errorLens?**: `boolean` \| [`MonoErrorLensOptions`](../interfaces/MonoErrorLensOptions.md)

##### folding?

> `optional` **folding?**: `boolean` \| [`MonoFoldingOptions`](../interfaces/MonoFoldingOptions.md)

##### foldingHighlight?

> `optional` **foldingHighlight?**: `boolean`

##### foldingImportsByDefault?

> `optional` **foldingImportsByDefault?**: `boolean`

##### foldingStrategy?

> `optional` **foldingStrategy?**: [`FoldingStrategy`](../type-aliases/FoldingStrategy.md)

##### fontFamily?

> `optional` **fontFamily?**: `string`

##### fontLigatures?

> `optional` **fontLigatures?**: `string` \| `boolean`

##### fontSize?

> `optional` **fontSize?**: `number`

##### fontWeight?

> `optional` **fontWeight?**: `string` \| `number`

##### formatOnPaste?

> `optional` **formatOnPaste?**: `boolean`

##### formatOnType?

> `optional` **formatOnType?**: `boolean`

##### glyphMargin?

> `optional` **glyphMargin?**: `boolean`

##### guides?

> `optional` **guides?**: `object`

###### guides.bracketPairs?

> `optional` **bracketPairs?**: `BracketPairGuidesMode`

###### guides.bracketPairsHorizontal?

> `optional` **bracketPairsHorizontal?**: `BracketPairGuidesMode`

###### guides.highlightActiveIndentation?

> `optional` **highlightActiveIndentation?**: `boolean`

###### guides.indentation?

> `optional` **indentation?**: `boolean`

##### hover?

> `optional` **hover?**: `object`

###### hover.above?

> `optional` **above?**: `boolean`

###### hover.delay?

> `optional` **delay?**: `number`

###### hover.enabled?

> `optional` **enabled?**: `boolean`

###### hover.hidingDelay?

> `optional` **hidingDelay?**: `number`

###### hover.openOnMouseHover?

> `optional` **openOnMouseHover?**: `boolean`

###### hover.sticky?

> `optional` **sticky?**: `boolean`

###### hover.trigger?

> `optional` **trigger?**: `"off"` \| `"click"` \| `"hover"`

##### indentSize?

> `optional` **indentSize?**: `IndentSizeMode`

##### inlayHints?

> `optional` **inlayHints?**: `object`

###### inlayHints.enabled?

> `optional` **enabled?**: `boolean`

###### inlayHints.fontFamily?

> `optional` **fontFamily?**: `string`

###### inlayHints.fontSize?

> `optional` **fontSize?**: `number`

###### inlayHints.onClick?

> `optional` **onClick?**: `"none"` \| `"placeCursor"` \| `"bubble"`

###### inlayHints.padding?

> `optional` **padding?**: `boolean`

##### inlineSuggest?

> `optional` **inlineSuggest?**: `object`

###### inlineSuggest.debounceMs?

> `optional` **debounceMs?**: `number`

###### inlineSuggest.enabled?

> `optional` **enabled?**: `boolean`

###### inlineSuggest.italic?

> `optional` **italic?**: `boolean`

###### inlineSuggest.showToolbar?

> `optional` **showToolbar?**: `"always"` \| `"never"` \| `"touch"` \| `"onHover"`

##### insertSpaces?

> `optional` **insertSpaces?**: `boolean`

##### language?

> `optional` **language?**: `string`

##### lightbulb?

> `optional` **lightbulb?**: `object`

###### lightbulb.enabled?

> `optional` **enabled?**: `LightbulbEnabledMode`

##### lineHeight?

> `optional` **lineHeight?**: `number`

##### lineHighlightStyle?

> `optional` **lineHighlightStyle?**: [`LineHighlightStyleMode`](../type-aliases/LineHighlightStyleMode.md)

##### lineNumbers?

> `optional` **lineNumbers?**: [`MonoLineNumbers`](../type-aliases/MonoLineNumbers.md)

##### lineNumbersMinChars?

> `optional` **lineNumbersMinChars?**: `number`

##### linkedEditing?

> `optional` **linkedEditing?**: `boolean`

##### links?

> `optional` **links?**: `boolean`

##### localize?

> `optional` **localize?**: (`message`) => `string`

Optional UI string localizer injected by the host application.

###### Parameters

###### message

`string`

###### Returns

`string`

##### matchBrackets?

> `optional` **matchBrackets?**: `"always"` \| `"never"` \| `"near"`

##### maxTokenizationLineLength?

> `optional` **maxTokenizationLineLength?**: `number`

##### minimap?

> `optional` **minimap?**: `MonoMinimapOptions`

##### mobileQuickKeys?

> `optional` **mobileQuickKeys?**: `boolean` \| [`MonoMobileQuickKeysOptions`](../interfaces/MonoMobileQuickKeysOptions.md)

##### model?

> `optional` **model?**: [`IMonoTextModel`](../interfaces/IMonoTextModel.md)

##### multiCursorLimit?

> `optional` **multiCursorLimit?**: `number`

##### multiCursorModifier?

> `optional` **multiCursorModifier?**: [`MultiCursorModifierMode`](../type-aliases/MultiCursorModifierMode.md)

##### multiCursorPaste?

> `optional` **multiCursorPaste?**: [`MultiCursorPasteMode`](../type-aliases/MultiCursorPasteMode.md)

##### occurrencesHighlight?

> `optional` **occurrencesHighlight?**: `boolean`

##### overscan?

> `optional` **overscan?**: `number`

##### pinchZoom?

> `optional` **pinchZoom?**: `boolean`

##### quickNav?

> `optional` **quickNav?**: [`MonoQuickNavOptions`](../interfaces/MonoQuickNavOptions.md)

##### quickSuggestions?

> `optional` **quickSuggestions?**: `boolean` \| \{ `comments?`: `boolean` \| `"off"` \| `"on"`; `other?`: `boolean` \| `"off"` \| `"on"`; `strings?`: `boolean` \| `"off"` \| `"on"`; \}

##### quickSuggestionsDelay?

> `optional` **quickSuggestionsDelay?**: `number`

##### readOnly?

> `optional` **readOnly?**: `boolean`

##### readOnlyMessage?

> `optional` **readOnlyMessage?**: `ReadOnlyMessageOption`

##### renderControlCharacters?

> `optional` **renderControlCharacters?**: `boolean`

##### renderLineHighlight?

> `optional` **renderLineHighlight?**: [`RenderLineHighlightMode`](../type-aliases/RenderLineHighlightMode.md)

##### renderWhitespace?

> `optional` **renderWhitespace?**: [`RenderWhitespaceMode`](../type-aliases/RenderWhitespaceMode.md)

##### rulers?

> `optional` **rulers?**: readonly `number`[]

##### scrollbar?

> `optional` **scrollbar?**: `OverlayScrollbarOptions`

##### scrollBeyondLastLine?

> `optional` **scrollBeyondLastLine?**: `boolean`

##### selectWholeUrl?

> `optional` **selectWholeUrl?**: `boolean`

##### semanticHighlighting?

> `optional` **semanticHighlighting?**: `object`

###### semanticHighlighting.enabled?

> `optional` **enabled?**: `boolean`

##### showFoldingControls?

> `optional` **showFoldingControls?**: `ShowFoldingControlsMode`

##### showUnused?

> `optional` **showUnused?**: `boolean`

##### signatureHelp?

> `optional` **signatureHelp?**: `object`

###### signatureHelp.cycle?

> `optional` **cycle?**: `boolean`

###### signatureHelp.enabled?

> `optional` **enabled?**: `boolean`

###### signatureHelp.trigger?

> `optional` **trigger?**: `"auto"` \| `"manual"`

##### snippetSuggestions?

> `optional` **snippetSuggestions?**: `SnippetSuggestionsMode`

##### stickyScroll?

> `optional` **stickyScroll?**: [`MonoStickyScrollOptions`](../interfaces/MonoStickyScrollOptions.md)

##### stickyTabStops?

> `optional` **stickyTabStops?**: `boolean`

##### suggest?

> `optional` **suggest?**: `MonoSuggestOptions`

##### suggestFontSize?

> `optional` **suggestFontSize?**: `number`

##### suggestLineHeight?

> `optional` **suggestLineHeight?**: `number`

##### suggestMatchOnWordStartOnly?

> `optional` **suggestMatchOnWordStartOnly?**: `boolean`

##### suggestOnTriggerCharacters?

> `optional` **suggestOnTriggerCharacters?**: `boolean`

##### suggestSelection?

> `optional` **suggestSelection?**: `SuggestSelectionMode`

##### tabCompletion?

> `optional` **tabCompletion?**: `TabCompletionMode`

##### tabSize?

> `optional` **tabSize?**: `number`

##### theme?

> `optional` **theme?**: `Partial`\<[`MonoEditorTheme`](../interfaces/MonoEditorTheme.md)\>

##### trimAutoWhitespace?

> `optional` **trimAutoWhitespace?**: `boolean`

##### undoGroupIdleMs?

> `optional` **undoGroupIdleMs?**: `number`

##### uri?

> `optional` **uri?**: `string` \| [`Uri`](Uri.md)

Optional model URI (e.g. `Uri.file(filePath)`) when creating an editor without an external model.

##### useTabStops?

> `optional` **useTabStops?**: `boolean`

##### value?

> `optional` **value?**: `string`

##### wordBasedSuggestions?

> `optional` **wordBasedSuggestions?**: `WordBasedSuggestionsMode`

##### wordWrap?

> `optional` **wordWrap?**: [`WordWrapMode`](../type-aliases/WordWrapMode.md)

##### wordWrapColumn?

> `optional` **wordWrapColumn?**: `number`

##### wrappingIndent?

> `optional` **wrappingIndent?**: [`WrappingIndentMode`](../type-aliases/WrappingIndentMode.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`getRawOptions`](../interfaces/IMonoEditor.md#getrawoptions)

***

### getScrolledVisiblePosition()

> **getScrolledVisiblePosition**(`p`): `object`

Defined in: browser/editor/MonoEditor.ts:250

#### Parameters

##### p

[`IPosition`](../interfaces/IPosition.md)

#### Returns

`object`

##### height

> **height**: `number`

##### left

> **left**: `number`

##### top

> **top**: `number`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`getScrolledVisiblePosition`](../interfaces/IMonoEditor.md#getscrolledvisibleposition)

***

### getScrollHeight()

> **getScrollHeight**(): `number`

Defined in: browser/editor/MonoEditor.ts:243

#### Returns

`number`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`getScrollHeight`](../interfaces/IMonoEditor.md#getscrollheight)

***

### getScrollLeft()

> **getScrollLeft**(): `number`

Defined in: browser/editor/MonoEditor.ts:240

#### Returns

`number`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`getScrollLeft`](../interfaces/IMonoEditor.md#getscrollleft)

***

### getScrollTop()

> **getScrollTop**(): `number`

Defined in: browser/editor/MonoEditor.ts:238

#### Returns

`number`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`getScrollTop`](../interfaces/IMonoEditor.md#getscrolltop)

***

### getScrollWidth()

> **getScrollWidth**(): `number`

Defined in: browser/editor/MonoEditor.ts:244

#### Returns

`number`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`getScrollWidth`](../interfaces/IMonoEditor.md#getscrollwidth)

***

### getSelection()

> **getSelection**(): [`ISelection`](../interfaces/ISelection.md)

Defined in: browser/editor/MonoEditor.ts:222

#### Returns

[`ISelection`](../interfaces/ISelection.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`getSelection`](../interfaces/IMonoEditor.md#getselection)

***

### getSelections()

> **getSelections**(): [`ISelection`](../interfaces/ISelection.md)[]

Defined in: browser/editor/MonoEditor.ts:224

#### Returns

[`ISelection`](../interfaces/ISelection.md)[]

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`getSelections`](../interfaces/IMonoEditor.md#getselections)

***

### getStructure()

> **getStructure**(): [`DocumentStructureService`](DocumentStructureService.md)

Defined in: browser/editor/MonoEditor.ts:369

#### Returns

[`DocumentStructureService`](DocumentStructureService.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`getStructure`](../interfaces/IMonoEditor.md#getstructure)

***

### getSupportedActions()

> **getSupportedActions**(): [`IMonoEditorAction`](../interfaces/IMonoEditorAction.md)[]

Defined in: browser/editor/MonoEditor.ts:331

#### Returns

[`IMonoEditorAction`](../interfaces/IMonoEditorAction.md)[]

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`getSupportedActions`](../interfaces/IMonoEditor.md#getsupportedactions)

***

### getTargetAtClientPoint()

> **getTargetAtClientPoint**(`x`, `y`): [`IMouseTarget`](../interfaces/IMouseTarget.md)

Defined in: browser/editor/MonoEditor.ts:249

#### Parameters

##### x

`number`

##### y

`number`

#### Returns

[`IMouseTarget`](../interfaces/IMouseTarget.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`getTargetAtClientPoint`](../interfaces/IMonoEditor.md#gettargetatclientpoint)

***

### getTopForLineNumber()

> **getTopForLineNumber**(`ln`): `number`

Defined in: browser/editor/MonoEditor.ts:251

#### Parameters

##### ln

`number`

#### Returns

`number`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`getTopForLineNumber`](../interfaces/IMonoEditor.md#gettopforlinenumber)

***

### getValue()

> **getValue**(): `string`

Defined in: browser/editor/MonoEditor.ts:176

#### Returns

`string`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`getValue`](../interfaces/IMonoEditor.md#getvalue)

***

### getVisibleRanges()

> **getVisibleRanges**(): `IRange`[]

Defined in: browser/editor/MonoEditor.ts:247

#### Returns

`IRange`[]

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`getVisibleRanges`](../interfaces/IMonoEditor.md#getvisibleranges)

***

### hasTextFocus()

> **hasTextFocus**(): `boolean`

Defined in: browser/editor/MonoEditor.ts:267

#### Returns

`boolean`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`hasTextFocus`](../interfaces/IMonoEditor.md#hastextfocus)

***

### hasWidgetFocus()

> **hasWidgetFocus**(): `boolean`

Defined in: browser/editor/MonoEditor.ts:268

#### Returns

`boolean`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`hasWidgetFocus`](../interfaces/IMonoEditor.md#haswidgetfocus)

***

### hideContextMenu()

> **hideContextMenu**(): `void`

Defined in: browser/editor/MonoEditor.ts:344

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`hideContextMenu`](../interfaces/IMonoEditor.md#hidecontextmenu)

***

### layout()

> **layout**(`dimension?`): `void`

Defined in: browser/editor/MonoEditor.ts:269

#### Parameters

##### dimension?

[`IDimension`](../interfaces/IDimension.md)

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`layout`](../interfaces/IMonoEditor.md#layout)

***

### layoutContentWidget()

> **layoutContentWidget**(`w`): `void`

Defined in: browser/editor/MonoEditor.ts:256

#### Parameters

##### w

[`IContentWidget`](../interfaces/IContentWidget.md)

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`layoutContentWidget`](../interfaces/IMonoEditor.md#layoutcontentwidget)

***

### layoutOverlayWidget()

> **layoutOverlayWidget**(`w`): `void`

Defined in: browser/editor/MonoEditor.ts:259

#### Parameters

##### w

[`IOverlayWidget`](../interfaces/IOverlayWidget.md)

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`layoutOverlayWidget`](../interfaces/IMonoEditor.md#layoutoverlaywidget)

***

### listKeybindings()

> **listKeybindings**(): [`MonoKeybinding`](../interfaces/MonoKeybinding.md)[]

Defined in: browser/editor/MonoEditor.ts:348

#### Returns

[`MonoKeybinding`](../interfaces/MonoKeybinding.md)[]

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`listKeybindings`](../interfaces/IMonoEditor.md#listkeybindings)

***

### nextGhostText()

> **nextGhostText**(): `void`

Defined in: browser/editor/MonoEditor.ts:365

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`nextGhostText`](../interfaces/IMonoEditor.md#nextghosttext)

***

### onContextMenu()

> **onContextMenu**(`l`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/MonoEditor.ts:313

#### Parameters

##### l

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`onContextMenu`](../interfaces/IMonoEditor.md#oncontextmenu)

***

### onDidBlurEditorText()

> **onDidBlurEditorText**(`l`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/MonoEditor.ts:303

#### Parameters

##### l

() => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`onDidBlurEditorText`](../interfaces/IMonoEditor.md#ondidblureditortext)

***

### onDidBlurEditorWidget()

> **onDidBlurEditorWidget**(`l`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/MonoEditor.ts:305

#### Parameters

##### l

() => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`onDidBlurEditorWidget`](../interfaces/IMonoEditor.md#ondidblureditorwidget)

***

### onDidChangeBreadcrumbs()

> **onDidChangeBreadcrumbs**(`l`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/MonoEditor.ts:321

#### Parameters

##### l

(`s`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`onDidChangeBreadcrumbs`](../interfaces/IMonoEditor.md#ondidchangebreadcrumbs)

***

### onDidChangeConfiguration()

> **onDidChangeConfiguration**(`l`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/MonoEditor.ts:296

#### Parameters

##### l

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`onDidChangeConfiguration`](../interfaces/IMonoEditor.md#ondidchangeconfiguration)

***

### onDidChangeCursorPosition()

> **onDidChangeCursorPosition**(`l`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/MonoEditor.ts:299

#### Parameters

##### l

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`onDidChangeCursorPosition`](../interfaces/IMonoEditor.md#ondidchangecursorposition)

***

### onDidChangeCursorSelection()

> **onDidChangeCursorSelection**(`l`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/MonoEditor.ts:300

#### Parameters

##### l

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`onDidChangeCursorSelection`](../interfaces/IMonoEditor.md#ondidchangecursorselection)

***

### onDidChangeKeybindings()

> **onDidChangeKeybindings**(`listener`): () => `void`

Defined in: browser/editor/MonoEditor.ts:350

#### Parameters

##### listener

() => `void`

#### Returns

() => `void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`onDidChangeKeybindings`](../interfaces/IMonoEditor.md#ondidchangekeybindings)

***

### onDidChangeMarkers()

> **onDidChangeMarkers**(`l`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/MonoEditor.ts:317

#### Parameters

##### l

(`markers`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`onDidChangeMarkers`](../interfaces/IMonoEditor.md#ondidchangemarkers)

***

### onDidChangeModel()

> **onDidChangeModel**(`l`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/MonoEditor.ts:291

#### Parameters

##### l

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`onDidChangeModel`](../interfaces/IMonoEditor.md#ondidchangemodel)

***

### onDidChangeModelContent()

> **onDidChangeModelContent**(`l`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/MonoEditor.ts:292

#### Parameters

##### l

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`onDidChangeModelContent`](../interfaces/IMonoEditor.md#ondidchangemodelcontent)

***

### onDidChangeModelDecorations()

> **onDidChangeModelDecorations**(`l`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/MonoEditor.ts:295

#### Parameters

##### l

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`onDidChangeModelDecorations`](../interfaces/IMonoEditor.md#ondidchangemodeldecorations)

***

### onDidChangeModelLanguage()

> **onDidChangeModelLanguage**(`l`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/MonoEditor.ts:293

#### Parameters

##### l

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`onDidChangeModelLanguage`](../interfaces/IMonoEditor.md#ondidchangemodellanguage)

***

### onDidChangeModelOptions()

> **onDidChangeModelOptions**(`l`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/MonoEditor.ts:294

#### Parameters

##### l

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`onDidChangeModelOptions`](../interfaces/IMonoEditor.md#ondidchangemodeloptions)

***

### onDidClickInlayHint()

> **onDidClickInlayHint**(`l`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/MonoEditor.ts:318

#### Parameters

##### l

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`onDidClickInlayHint`](../interfaces/IMonoEditor.md#ondidclickinlayhint)

***

### onDidCompositionEnd()

> **onDidCompositionEnd**(`l`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/MonoEditor.ts:308

#### Parameters

##### l

() => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`onDidCompositionEnd`](../interfaces/IMonoEditor.md#ondidcompositionend)

***

### onDidCompositionStart()

> **onDidCompositionStart**(`l`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/MonoEditor.ts:307

#### Parameters

##### l

() => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`onDidCompositionStart`](../interfaces/IMonoEditor.md#ondidcompositionstart)

***

### onDidContentSizeChange()

> **onDidContentSizeChange**(`l`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/MonoEditor.ts:298

#### Parameters

##### l

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`onDidContentSizeChange`](../interfaces/IMonoEditor.md#ondidcontentsizechange)

***

### onDidDispose()

> **onDidDispose**(`l`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/MonoEditor.ts:316

#### Parameters

##### l

() => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`onDidDispose`](../interfaces/IMonoEditor.md#ondiddispose)

***

### onDidFocusEditorText()

> **onDidFocusEditorText**(`l`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/MonoEditor.ts:302

#### Parameters

##### l

() => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`onDidFocusEditorText`](../interfaces/IMonoEditor.md#ondidfocuseditortext)

***

### onDidFocusEditorWidget()

> **onDidFocusEditorWidget**(`l`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/MonoEditor.ts:304

#### Parameters

##### l

() => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`onDidFocusEditorWidget`](../interfaces/IMonoEditor.md#ondidfocuseditorwidget)

***

### onDidLayoutChange()

> **onDidLayoutChange**(`l`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/MonoEditor.ts:297

#### Parameters

##### l

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`onDidLayoutChange`](../interfaces/IMonoEditor.md#ondidlayoutchange)

***

### onDidPaste()

> **onDidPaste**(`l`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/MonoEditor.ts:306

#### Parameters

##### l

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`onDidPaste`](../interfaces/IMonoEditor.md#ondidpaste)

***

### onDidRequestGoToLine()

> **onDidRequestGoToLine**(`l`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/MonoEditor.ts:319

#### Parameters

##### l

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`onDidRequestGoToLine`](../interfaces/IMonoEditor.md#ondidrequestgotoline)

***

### onDidRequestGoToSymbol()

> **onDidRequestGoToSymbol**(`l`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/MonoEditor.ts:320

#### Parameters

##### l

() => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`onDidRequestGoToSymbol`](../interfaces/IMonoEditor.md#ondidrequestgotosymbol)

***

### onDidScrollChange()

> **onDidScrollChange**(`l`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/MonoEditor.ts:301

#### Parameters

##### l

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`onDidScrollChange`](../interfaces/IMonoEditor.md#ondidscrollchange)

***

### onKeyDown()

> **onKeyDown**(`l`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/MonoEditor.ts:314

#### Parameters

##### l

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`onKeyDown`](../interfaces/IMonoEditor.md#onkeydown)

***

### onKeyUp()

> **onKeyUp**(`l`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/MonoEditor.ts:315

#### Parameters

##### l

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`onKeyUp`](../interfaces/IMonoEditor.md#onkeyup)

***

### onMouseDown()

> **onMouseDown**(`l`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/MonoEditor.ts:309

#### Parameters

##### l

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`onMouseDown`](../interfaces/IMonoEditor.md#onmousedown)

***

### onMouseLeave()

> **onMouseLeave**(`l`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/MonoEditor.ts:312

#### Parameters

##### l

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`onMouseLeave`](../interfaces/IMonoEditor.md#onmouseleave)

***

### onMouseMove()

> **onMouseMove**(`l`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/MonoEditor.ts:311

#### Parameters

##### l

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`onMouseMove`](../interfaces/IMonoEditor.md#onmousemove)

***

### onMouseUp()

> **onMouseUp**(`l`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/MonoEditor.ts:310

#### Parameters

##### l

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`onMouseUp`](../interfaces/IMonoEditor.md#onmouseup)

***

### prevGhostText()

> **prevGhostText**(): `void`

Defined in: browser/editor/MonoEditor.ts:366

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`prevGhostText`](../interfaces/IMonoEditor.md#prevghosttext)

***

### pushEditOperations()

> **pushEditOperations**(`before`, `ops`, `computer?`): [`ISelection`](../interfaces/ISelection.md)[]

Defined in: browser/editor/MonoEditor.ts:211

#### Parameters

##### before

[`ISelection`](../interfaces/ISelection.md)[]

##### ops

readonly [`IIdentifiedSingleEditOperation`](../interfaces/IIdentifiedSingleEditOperation.md)[]

##### computer?

[`ICursorStateComputer`](../type-aliases/ICursorStateComputer.md)

#### Returns

[`ISelection`](../interfaces/ISelection.md)[]

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`pushEditOperations`](../interfaces/IMonoEditor.md#pusheditoperations)

***

### pushUndoStop()

> **pushUndoStop**(): `boolean`

Defined in: browser/editor/MonoEditor.ts:189

#### Returns

`boolean`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`pushUndoStop`](../interfaces/IMonoEditor.md#pushundostop)

***

### registerCommand()

> **registerCommand**(`id`, `h`, `m?`): `MonoDisposable`

Defined in: browser/editor/MonoEditor.ts:324

#### Parameters

##### id

`string`

##### h

[`MonoCommandHandler`](../type-aliases/MonoCommandHandler.md)

##### m?

`Omit`\<[`MonoRegisteredCommand`](../interfaces/MonoRegisteredCommand.md), `"id"` \| `"handler"`\>

#### Returns

`MonoDisposable`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`registerCommand`](../interfaces/IMonoEditor.md#registercommand)

***

### removeContentWidget()

> **removeContentWidget**(`w`): `void`

Defined in: browser/editor/MonoEditor.ts:257

#### Parameters

##### w

[`IContentWidget`](../interfaces/IContentWidget.md)

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`removeContentWidget`](../interfaces/IMonoEditor.md#removecontentwidget)

***

### removeContextMenuItem()

> **removeContextMenuItem**(`id`): `void`

Defined in: browser/editor/MonoEditor.ts:342

#### Parameters

##### id

`string`

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`removeContextMenuItem`](../interfaces/IMonoEditor.md#removecontextmenuitem)

***

### removeKeybinding()

> **removeKeybinding**(`id`): `void`

Defined in: browser/editor/MonoEditor.ts:347

#### Parameters

##### id

`string`

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`removeKeybinding`](../interfaces/IMonoEditor.md#removekeybinding)

***

### removeOverlayWidget()

> **removeOverlayWidget**(`w`): `void`

Defined in: browser/editor/MonoEditor.ts:260

#### Parameters

##### w

[`IOverlayWidget`](../interfaces/IOverlayWidget.md)

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`removeOverlayWidget`](../interfaces/IMonoEditor.md#removeoverlaywidget)

***

### restoreViewState()

> **restoreViewState**(`s`): `void`

Defined in: browser/editor/MonoEditor.ts:263

#### Parameters

##### s

[`IEditorViewState`](../interfaces/IEditorViewState.md)

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`restoreViewState`](../interfaces/IMonoEditor.md#restoreviewstate)

***

### revealFind()

> **revealFind**(): `void`

Defined in: browser/editor/MonoEditor.ts:352

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`revealFind`](../interfaces/IMonoEditor.md#revealfind)

***

### revealLine()

> **revealLine**(`ln`, `_st?`): `void`

Defined in: browser/editor/MonoEditor.ts:230

#### Parameters

##### ln

`number`

##### \_st?

`number`

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`revealLine`](../interfaces/IMonoEditor.md#revealline)

***

### revealLineInCenter()

> **revealLineInCenter**(`ln`, `_st?`): `void`

Defined in: browser/editor/MonoEditor.ts:231

#### Parameters

##### ln

`number`

##### \_st?

`number`

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`revealLineInCenter`](../interfaces/IMonoEditor.md#reveallineincenter)

***

### revealLines()

> **revealLines**(`s`, `e`, `_st?`): `void`

Defined in: browser/editor/MonoEditor.ts:232

#### Parameters

##### s

`number`

##### e

`number`

##### \_st?

`number`

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`revealLines`](../interfaces/IMonoEditor.md#reveallines)

***

### revealLinesInCenter()

> **revealLinesInCenter**(`s`, `e`, `_st?`): `void`

Defined in: browser/editor/MonoEditor.ts:233

#### Parameters

##### s

`number`

##### e

`number`

##### \_st?

`number`

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`revealLinesInCenter`](../interfaces/IMonoEditor.md#reveallinesincenter)

***

### revealPosition()

> **revealPosition**(`p`, `_st?`): `void`

Defined in: browser/editor/MonoEditor.ts:234

#### Parameters

##### p

[`IPosition`](../interfaces/IPosition.md)

##### \_st?

`number`

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`revealPosition`](../interfaces/IMonoEditor.md#revealposition)

***

### revealPositionInCenter()

> **revealPositionInCenter**(`p`, `_st?`): `void`

Defined in: browser/editor/MonoEditor.ts:235

#### Parameters

##### p

[`IPosition`](../interfaces/IPosition.md)

##### \_st?

`number`

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`revealPositionInCenter`](../interfaces/IMonoEditor.md#revealpositionincenter)

***

### revealRange()

> **revealRange**(`r`, `_st?`): `void`

Defined in: browser/editor/MonoEditor.ts:236

#### Parameters

##### r

`IRange`

##### \_st?

`number`

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`revealRange`](../interfaces/IMonoEditor.md#revealrange)

***

### revealRangeInCenter()

> **revealRangeInCenter**(`r`, `_st?`): `void`

Defined in: browser/editor/MonoEditor.ts:237

#### Parameters

##### r

`IRange`

##### \_st?

`number`

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`revealRangeInCenter`](../interfaces/IMonoEditor.md#revealrangeincenter)

***

### revealReplace()

> **revealReplace**(): `void`

Defined in: browser/editor/MonoEditor.ts:353

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`revealReplace`](../interfaces/IMonoEditor.md#revealreplace)

***

### saveViewState()

> **saveViewState**(): [`IEditorViewState`](../interfaces/IEditorViewState.md)

Defined in: browser/editor/MonoEditor.ts:262

#### Returns

[`IEditorViewState`](../interfaces/IEditorViewState.md)

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`saveViewState`](../interfaces/IMonoEditor.md#saveviewstate)

***

### setContext()

> **setContext**(`k`, `v`): `void`

Defined in: browser/editor/MonoEditor.ts:334

#### Parameters

##### k

`string`

##### v

`string` \| `number` \| `boolean`

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`setContext`](../interfaces/IMonoEditor.md#setcontext)

***

### setContextMenuItems()

> **setContextMenuItems**(`i`): `void`

Defined in: browser/editor/MonoEditor.ts:340

#### Parameters

##### i

[`MonoMenuItem`](../interfaces/MonoMenuItem.md)[]

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`setContextMenuItems`](../interfaces/IMonoEditor.md#setcontextmenuitems)

***

### setContextMenuStyle()

> **setContextMenuStyle**(`s`): `void`

Defined in: browser/editor/MonoEditor.ts:343

#### Parameters

##### s

[`MonoMenuStyle`](../interfaces/MonoMenuStyle.md)

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`setContextMenuStyle`](../interfaces/IMonoEditor.md#setcontextmenustyle)

***

### setExternalKeybindingsManaged()

> **setExternalKeybindingsManaged**(`managed`): `void`

Defined in: browser/editor/MonoEditor.ts:349

#### Parameters

##### managed

`boolean`

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`setExternalKeybindingsManaged`](../interfaces/IMonoEditor.md#setexternalkeybindingsmanaged)

***

### setGhostTexts()

> **setGhostTexts**(`items`): `void`

Defined in: browser/editor/MonoEditor.ts:359

#### Parameters

##### items

readonly [`GhostTextItem`](../interfaces/GhostTextItem.md)[]

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`setGhostTexts`](../interfaces/IMonoEditor.md#setghosttexts)

***

### setHiddenAreas()

> **setHiddenAreas**(`ranges`): `void`

Defined in: browser/editor/MonoEditor.ts:254

#### Parameters

##### ranges

readonly `IRange`[]

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`setHiddenAreas`](../interfaces/IMonoEditor.md#sethiddenareas)

***

### setLanguageId()

> **setLanguageId**(`id`): `void`

Defined in: browser/editor/MonoEditor.ts:183

#### Parameters

##### id

`string`

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`setLanguageId`](../interfaces/IMonoEditor.md#setlanguageid)

***

### setModel()

> **setModel**(`nextModel`): `void`

Defined in: browser/editor/MonoEditor.ts:191

#### Parameters

##### nextModel

[`IMonoTextModel`](../interfaces/IMonoTextModel.md)

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`setModel`](../interfaces/IMonoEditor.md#setmodel)

***

### setModelMarkers()

> **setModelMarkers**(`owner`, `m`): `void`

Defined in: browser/editor/MonoEditor.ts:338

#### Parameters

##### owner

`string`

##### m

[`IMarkerData`](../interfaces/IMarkerData.md)[]

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`setModelMarkers`](../interfaces/IMonoEditor.md#setmodelmarkers)

***

### setPosition()

> **setPosition**(`positionOrLine`, `column?`): `void`

Defined in: browser/editor/MonoEditor.ts:215

#### Parameters

##### positionOrLine

`number` \| [`IPosition`](../interfaces/IPosition.md)

##### column?

`number`

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`setPosition`](../interfaces/IMonoEditor.md#setposition)

***

### setScrollLeft()

> **setScrollLeft**(`scrollLeft`, `_st?`): `void`

Defined in: browser/editor/MonoEditor.ts:241

#### Parameters

##### scrollLeft

`number`

##### \_st?

`number`

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`setScrollLeft`](../interfaces/IMonoEditor.md#setscrollleft)

***

### setScrollPosition()

> **setScrollPosition**(`pos`, `_st?`): `void`

Defined in: browser/editor/MonoEditor.ts:242

#### Parameters

##### pos

###### scrollLeft?

`number`

###### scrollTop?

`number`

##### \_st?

`number`

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`setScrollPosition`](../interfaces/IMonoEditor.md#setscrollposition)

***

### setScrollTop()

> **setScrollTop**(`scrollTop`, `_st?`): `void`

Defined in: browser/editor/MonoEditor.ts:239

#### Parameters

##### scrollTop

`number`

##### \_st?

`number`

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`setScrollTop`](../interfaces/IMonoEditor.md#setscrolltop)

***

### setSelection()

> **setSelection**(`sel`): `void`

Defined in: browser/editor/MonoEditor.ts:223

#### Parameters

##### sel

[`ISelection`](../interfaces/ISelection.md)

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`setSelection`](../interfaces/IMonoEditor.md#setselection)

***

### setSelections()

> **setSelections**(`sels`): `void`

Defined in: browser/editor/MonoEditor.ts:225

#### Parameters

##### sels

[`ISelection`](../interfaces/ISelection.md)[]

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`setSelections`](../interfaces/IMonoEditor.md#setselections)

***

### setStickyScroll()

> **setStickyScroll**(`opts`): `void`

Defined in: browser/editor/MonoEditor.ts:351

#### Parameters

##### opts

[`MonoStickyScrollOptions`](../interfaces/MonoStickyScrollOptions.md)

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`setStickyScroll`](../interfaces/IMonoEditor.md#setstickyscroll)

***

### setTheme()

> **setTheme**(`theme`): `void`

Defined in: browser/editor/MonoEditor.ts:289

#### Parameters

##### theme

`string` \| `Partial`\<[`MonoEditorTheme`](../interfaces/MonoEditorTheme.md)\>

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`setTheme`](../interfaces/IMonoEditor.md#settheme)

***

### setValue()

> **setValue**(`value`): `void`

Defined in: browser/editor/MonoEditor.ts:177

#### Parameters

##### value

`string`

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`setValue`](../interfaces/IMonoEditor.md#setvalue)

***

### showContextMenu()

> **showContextMenu**(): `void`

Defined in: browser/editor/MonoEditor.ts:345

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`showContextMenu`](../interfaces/IMonoEditor.md#showcontextmenu)

***

### toggleFoldAtLine()

> **toggleFoldAtLine**(`ln`): `void`

Defined in: browser/editor/MonoEditor.ts:355

#### Parameters

##### ln

`number`

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`toggleFoldAtLine`](../interfaces/IMonoEditor.md#togglefoldatline)

***

### trigger()

> **trigger**(`_s`, `id`, `payload?`): `void`

Defined in: browser/editor/MonoEditor.ts:329

#### Parameters

##### \_s

`string`

##### id

`string`

##### payload?

`unknown`

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`trigger`](../interfaces/IMonoEditor.md#trigger)

***

### unfoldAll()

> **unfoldAll**(): `void`

Defined in: browser/editor/MonoEditor.ts:357

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`unfoldAll`](../interfaces/IMonoEditor.md#unfoldall)

***

### updateOptions()

> **updateOptions**(`options`): `void`

Defined in: browser/editor/MonoEditor.ts:277

#### Parameters

##### options

`Partial`\<[`MonoEditorOptions`](../interfaces/MonoEditorOptions.md)\>

#### Returns

`void`

#### Implementation of

[`IMonoEditor`](../interfaces/IMonoEditor.md).[`updateOptions`](../interfaces/IMonoEditor.md#updateoptions)
