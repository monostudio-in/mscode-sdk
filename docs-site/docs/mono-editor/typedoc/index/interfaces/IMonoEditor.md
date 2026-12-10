# Interface: IMonoEditor

Defined in: browser/editor/editorTypes.ts:109

## Methods

### acceptGhostText()

> **acceptGhostText**(): `boolean`

Defined in: browser/editor/editorTypes.ts:264

#### Returns

`boolean`

***

### acceptGhostTextLine()

> **acceptGhostTextLine**(): `boolean`

Defined in: browser/editor/editorTypes.ts:266

#### Returns

`boolean`

***

### acceptGhostTextWord()

> **acceptGhostTextWord**(): `boolean`

Defined in: browser/editor/editorTypes.ts:265

#### Returns

`boolean`

***

### addAction()

> **addAction**(`action`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/editorTypes.ts:225

#### Parameters

##### action

[`MonoAction`](MonoAction.md)

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### addContentWidget()

> **addContentWidget**(`widget`): `void`

Defined in: browser/editor/editorTypes.ts:171

#### Parameters

##### widget

[`IContentWidget`](IContentWidget.md)

#### Returns

`void`

***

### addContextMenuItem()

> **addContextMenuItem**(`item`): `void`

Defined in: browser/editor/editorTypes.ts:242

#### Parameters

##### item

[`MonoMenuItem`](MonoMenuItem.md)

#### Returns

`void`

***

### addKeybinding()

> **addKeybinding**(`binding`): () => `void`

Defined in: browser/editor/editorTypes.ts:247

#### Parameters

##### binding

[`MonoKeybinding`](MonoKeybinding.md)

#### Returns

() => `void`

***

### addOverlayWidget()

> **addOverlayWidget**(`widget`): `void`

Defined in: browser/editor/editorTypes.ts:174

#### Parameters

##### widget

[`IOverlayWidget`](IOverlayWidget.md)

#### Returns

`void`

***

### blur()

> **blur**(): `void`

Defined in: browser/editor/editorTypes.ts:183

#### Returns

`void`

***

### changeViewZones()

> **changeViewZones**(`callback`): `void`

Defined in: browser/editor/editorTypes.ts:177

#### Parameters

##### callback

(`accessor`) => `void`

#### Returns

`void`

***

### clearGhostTexts()

> **clearGhostTexts**(`owner?`): `void`

Defined in: browser/editor/editorTypes.ts:262

#### Parameters

##### owner?

`string`

#### Returns

`void`

***

### createContextKey()

> **createContextKey**\<`T`\>(`key`, `defaultValue`): [`IContextKey`](IContextKey.md)\<`T`\>

Defined in: browser/editor/editorTypes.ts:229

#### Type Parameters

##### T

`T` = `string` \| `number` \| `boolean`

#### Parameters

##### key

`string`

##### defaultValue

`T`

#### Returns

[`IContextKey`](IContextKey.md)\<`T`\>

***

### createDecorationsCollection()

> **createDecorationsCollection**(`decorations?`): [`IEditorDecorationsCollection`](IEditorDecorationsCollection.md)

Defined in: browser/editor/editorTypes.ts:237

#### Parameters

##### decorations?

[`IModelDeltaDecoration`](IModelDeltaDecoration.md)[]

#### Returns

[`IEditorDecorationsCollection`](IEditorDecorationsCollection.md)

***

### deltaDecorations()

> **deltaDecorations**(`oldDecorations`, `newDecorations`): `string`[]

Defined in: browser/editor/editorTypes.ts:236

#### Parameters

##### oldDecorations

`string`[]

##### newDecorations

[`IModelDeltaDecoration`](IModelDeltaDecoration.md)[]

#### Returns

`string`[]

***

### dismissGhostText()

> **dismissGhostText**(): `void`

Defined in: browser/editor/editorTypes.ts:269

#### Returns

`void`

***

### dispose()

> **dispose**(): `void`

Defined in: browser/editor/editorTypes.ts:274

#### Returns

`void`

***

### executeCommand()

> **executeCommand**(`id`, ...`args`): `Promise`\<`unknown`\>

Defined in: browser/editor/editorTypes.ts:232

#### Parameters

##### id

`string`

##### args

...`unknown`[]

#### Returns

`Promise`\<`unknown`\>

***

### executeEdits()

> **executeEdits**(`source`, `edits`, `endCursorState?`): `boolean`

Defined in: browser/editor/editorTypes.ts:125

#### Parameters

##### source

`string`

##### edits

[`IIdentifiedSingleEditOperation`](IIdentifiedSingleEditOperation.md)[]

##### endCursorState?

[`ISelection`](ISelection.md)[] \| [`ICursorStateComputer`](../type-aliases/ICursorStateComputer.md)

#### Returns

`boolean`

***

### focus()

> **focus**(): `void`

Defined in: browser/editor/editorTypes.ts:182

#### Returns

`void`

***

### foldAll()

> **foldAll**(): `void`

Defined in: browser/editor/editorTypes.ts:256

#### Returns

`void`

***

### getAction()

> **getAction**(`id`): [`IMonoEditorAction`](IMonoEditorAction.md)

Defined in: browser/editor/editorTypes.ts:226

#### Parameters

##### id

`string`

#### Returns

[`IMonoEditorAction`](IMonoEditorAction.md)

***

### getAlternativeVersionId()

> **getAlternativeVersionId**(): `number`

Defined in: browser/editor/editorTypes.ts:121

#### Returns

`number`

***

### getBottomForLineNumber()

> **getBottomForLineNumber**(`lineNumber`): `number`

Defined in: browser/editor/editorTypes.ts:167

#### Parameters

##### lineNumber

`number`

#### Returns

`number`

***

### getBreadcrumbs()

> **getBreadcrumbs**(): [`IBreadcrumbsModel`](IBreadcrumbsModel.md)

Defined in: browser/editor/editorTypes.ts:272

#### Returns

[`IBreadcrumbsModel`](IBreadcrumbsModel.md)

***

### getCommandsForPalette()

> **getCommandsForPalette**(`filter?`): [`MonoPaletteCommandItem`](MonoPaletteCommandItem.md)[]

Defined in: browser/editor/editorTypes.ts:233

#### Parameters

##### filter?

`string`

#### Returns

[`MonoPaletteCommandItem`](MonoPaletteCommandItem.md)[]

***

### getContainerDomNode()

> **getContainerDomNode**(): `HTMLElement`

Defined in: browser/editor/editorTypes.ts:113

#### Returns

`HTMLElement`

***

### getContentHeight()

> **getContentHeight**(): `number`

Defined in: browser/editor/editorTypes.ts:159

#### Returns

`number`

***

### getContentWidth()

> **getContentWidth**(): `number`

Defined in: browser/editor/editorTypes.ts:160

#### Returns

`number`

***

### getDocumentSymbols()

> **getDocumentSymbols**(): `Promise`\<[`DocumentSymbol`](DocumentSymbol.md)[]\>

Defined in: browser/editor/editorTypes.ts:270

#### Returns

`Promise`\<[`DocumentSymbol`](DocumentSymbol.md)[]\>

***

### getDomNode()

> **getDomNode**(): `HTMLElement`

Defined in: browser/editor/editorTypes.ts:112

#### Returns

`HTMLElement`

***

### getEditorType()

> **getEditorType**(): `string`

Defined in: browser/editor/editorTypes.ts:111

#### Returns

`string`

***

### getFoldedCount()

> **getFoldedCount**(): `number`

Defined in: browser/editor/editorTypes.ts:255

#### Returns

`number`

***

### getGhostTexts()

> **getGhostTexts**(`owner?`): readonly [`GhostTextItem`](GhostTextItem.md)[]

Defined in: browser/editor/editorTypes.ts:263

#### Parameters

##### owner?

`string`

#### Returns

readonly [`GhostTextItem`](GhostTextItem.md)[]

***

### getId()

> **getId**(): `string`

Defined in: browser/editor/editorTypes.ts:110

#### Returns

`string`

***

### getLanguageId()

> **getLanguageId**(): `string`

Defined in: browser/editor/editorTypes.ts:118

#### Returns

`string`

***

### getLayoutInfo()

> **getLayoutInfo**(): [`IEditorLayoutInfo`](IEditorLayoutInfo.md)

Defined in: browser/editor/editorTypes.ts:163

#### Returns

[`IEditorLayoutInfo`](IEditorLayoutInfo.md)

***

### getModel()

> **getModel**(): [`IMonoTextModel`](IMonoTextModel.md)

Defined in: browser/editor/editorTypes.ts:122

#### Returns

[`IMonoTextModel`](IMonoTextModel.md)

***

### getModelMarkers()

> **getModelMarkers**(`filter?`): [`IMarker`](IMarker.md)[]

Defined in: browser/editor/editorTypes.ts:239

#### Parameters

##### filter?

###### owner?

`string`

###### take?

`number`

#### Returns

[`IMarker`](IMarker.md)[]

***

### getModelVersionId()

> **getModelVersionId**(): `number`

Defined in: browser/editor/editorTypes.ts:120

#### Returns

`number`

***

### getOffsetForColumn()

> **getOffsetForColumn**(`lineNumber`, `column`): `number`

Defined in: browser/editor/editorTypes.ts:168

#### Parameters

##### lineNumber

`number`

##### column

`number`

#### Returns

`number`

***

### getOption()

> **getOption**\<`T`\>(`name`): `T`

Defined in: browser/editor/editorTypes.ts:192

#### Type Parameters

##### T

`T` = `unknown`

#### Parameters

##### name

`string`

#### Returns

`T`

***

### getOptions()

> **getOptions**(): `Readonly`\<[`MonoEditorOptions`](MonoEditorOptions.md)\>

Defined in: browser/editor/editorTypes.ts:189

#### Returns

`Readonly`\<[`MonoEditorOptions`](MonoEditorOptions.md)\>

***

### getPaletteService()

> **getPaletteService**(): [`PaletteService`](../classes/PaletteService.md)

Defined in: browser/editor/editorTypes.ts:234

#### Returns

[`PaletteService`](../classes/PaletteService.md)

***

### getPosition()

> **getPosition**(): [`IPosition`](IPosition.md)

Defined in: browser/editor/editorTypes.ts:136

#### Returns

[`IPosition`](IPosition.md)

***

### getRawOptions()

> **getRawOptions**(): `Readonly`\<[`MonoEditorOptions`](MonoEditorOptions.md)\>

Defined in: browser/editor/editorTypes.ts:190

#### Returns

`Readonly`\<[`MonoEditorOptions`](MonoEditorOptions.md)\>

***

### getScrolledVisiblePosition()

> **getScrolledVisiblePosition**(`position`): `object`

Defined in: browser/editor/editorTypes.ts:165

#### Parameters

##### position

[`IPosition`](IPosition.md)

#### Returns

`object`

##### height

> **height**: `number`

##### left

> **left**: `number`

##### top

> **top**: `number`

***

### getScrollHeight()

> **getScrollHeight**(): `number`

Defined in: browser/editor/editorTypes.ts:157

#### Returns

`number`

***

### getScrollLeft()

> **getScrollLeft**(): `number`

Defined in: browser/editor/editorTypes.ts:154

#### Returns

`number`

***

### getScrollTop()

> **getScrollTop**(): `number`

Defined in: browser/editor/editorTypes.ts:152

#### Returns

`number`

***

### getScrollWidth()

> **getScrollWidth**(): `number`

Defined in: browser/editor/editorTypes.ts:158

#### Returns

`number`

***

### getSelection()

> **getSelection**(): [`ISelection`](ISelection.md)

Defined in: browser/editor/editorTypes.ts:138

#### Returns

[`ISelection`](ISelection.md)

***

### getSelections()

> **getSelections**(): [`ISelection`](ISelection.md)[]

Defined in: browser/editor/editorTypes.ts:140

#### Returns

[`ISelection`](ISelection.md)[]

***

### getStructure()

> **getStructure**(): [`IDocumentStructure`](IDocumentStructure.md)

Defined in: browser/editor/editorTypes.ts:271

#### Returns

[`IDocumentStructure`](IDocumentStructure.md)

***

### getSupportedActions()

> **getSupportedActions**(): [`IMonoEditorAction`](IMonoEditorAction.md)[]

Defined in: browser/editor/editorTypes.ts:227

#### Returns

[`IMonoEditorAction`](IMonoEditorAction.md)[]

***

### getTargetAtClientPoint()

> **getTargetAtClientPoint**(`clientX`, `clientY`): [`IMouseTarget`](IMouseTarget.md)

Defined in: browser/editor/editorTypes.ts:164

#### Parameters

##### clientX

`number`

##### clientY

`number`

#### Returns

[`IMouseTarget`](IMouseTarget.md)

***

### getTopForLineNumber()

> **getTopForLineNumber**(`lineNumber`): `number`

Defined in: browser/editor/editorTypes.ts:166

#### Parameters

##### lineNumber

`number`

#### Returns

`number`

***

### getValue()

> **getValue**(): `string`

Defined in: browser/editor/editorTypes.ts:116

#### Returns

`string`

***

### getVisibleRanges()

> **getVisibleRanges**(): `IRange`[]

Defined in: browser/editor/editorTypes.ts:162

#### Returns

`IRange`[]

***

### hasTextFocus()

> **hasTextFocus**(): `boolean`

Defined in: browser/editor/editorTypes.ts:184

#### Returns

`boolean`

***

### hasWidgetFocus()

> **hasWidgetFocus**(): `boolean`

Defined in: browser/editor/editorTypes.ts:185

#### Returns

`boolean`

***

### hideContextMenu()

> **hideContextMenu**(): `void`

Defined in: browser/editor/editorTypes.ts:245

#### Returns

`void`

***

### layout()

> **layout**(`dimension?`): `void`

Defined in: browser/editor/editorTypes.ts:186

#### Parameters

##### dimension?

[`IDimension`](IDimension.md)

#### Returns

`void`

***

### layoutContentWidget()

> **layoutContentWidget**(`widget`): `void`

Defined in: browser/editor/editorTypes.ts:172

#### Parameters

##### widget

[`IContentWidget`](IContentWidget.md)

#### Returns

`void`

***

### layoutOverlayWidget()

> **layoutOverlayWidget**(`widget`): `void`

Defined in: browser/editor/editorTypes.ts:175

#### Parameters

##### widget

[`IOverlayWidget`](IOverlayWidget.md)

#### Returns

`void`

***

### listKeybindings()

> **listKeybindings**(): [`MonoKeybinding`](MonoKeybinding.md)[]

Defined in: browser/editor/editorTypes.ts:249

#### Returns

[`MonoKeybinding`](MonoKeybinding.md)[]

***

### nextGhostText()

> **nextGhostText**(): `void`

Defined in: browser/editor/editorTypes.ts:267

#### Returns

`void`

***

### onContextMenu()

> **onContextMenu**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/editorTypes.ts:215

#### Parameters

##### listener

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### onDidBlurEditorText()

> **onDidBlurEditorText**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/editorTypes.ts:205

#### Parameters

##### listener

() => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### onDidBlurEditorWidget()

> **onDidBlurEditorWidget**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/editorTypes.ts:207

#### Parameters

##### listener

() => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### onDidChangeBreadcrumbs()

> **onDidChangeBreadcrumbs**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/editorTypes.ts:223

#### Parameters

##### listener

(`snapshot`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### onDidChangeConfiguration()

> **onDidChangeConfiguration**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/editorTypes.ts:198

#### Parameters

##### listener

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### onDidChangeCursorPosition()

> **onDidChangeCursorPosition**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/editorTypes.ts:201

#### Parameters

##### listener

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### onDidChangeCursorSelection()

> **onDidChangeCursorSelection**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/editorTypes.ts:202

#### Parameters

##### listener

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### onDidChangeKeybindings()

> **onDidChangeKeybindings**(`listener`): () => `void`

Defined in: browser/editor/editorTypes.ts:251

#### Parameters

##### listener

() => `void`

#### Returns

() => `void`

***

### onDidChangeMarkers()

> **onDidChangeMarkers**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/editorTypes.ts:219

#### Parameters

##### listener

(`markers`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### onDidChangeModel()

> **onDidChangeModel**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/editorTypes.ts:124

#### Parameters

##### listener

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### onDidChangeModelContent()

> **onDidChangeModelContent**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/editorTypes.ts:194

#### Parameters

##### listener

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### onDidChangeModelDecorations()

> **onDidChangeModelDecorations**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/editorTypes.ts:197

#### Parameters

##### listener

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### onDidChangeModelLanguage()

> **onDidChangeModelLanguage**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/editorTypes.ts:195

#### Parameters

##### listener

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### onDidChangeModelOptions()

> **onDidChangeModelOptions**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/editorTypes.ts:196

#### Parameters

##### listener

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### onDidClickInlayHint()

> **onDidClickInlayHint**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/editorTypes.ts:220

#### Parameters

##### listener

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### onDidCompositionEnd()

> **onDidCompositionEnd**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/editorTypes.ts:210

#### Parameters

##### listener

() => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### onDidCompositionStart()

> **onDidCompositionStart**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/editorTypes.ts:209

#### Parameters

##### listener

() => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### onDidContentSizeChange()

> **onDidContentSizeChange**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/editorTypes.ts:200

#### Parameters

##### listener

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### onDidDispose()

> **onDidDispose**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/editorTypes.ts:218

#### Parameters

##### listener

() => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### onDidFocusEditorText()

> **onDidFocusEditorText**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/editorTypes.ts:204

#### Parameters

##### listener

() => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### onDidFocusEditorWidget()

> **onDidFocusEditorWidget**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/editorTypes.ts:206

#### Parameters

##### listener

() => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### onDidLayoutChange()

> **onDidLayoutChange**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/editorTypes.ts:199

#### Parameters

##### listener

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### onDidPaste()

> **onDidPaste**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/editorTypes.ts:208

#### Parameters

##### listener

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### onDidRequestGoToLine()

> **onDidRequestGoToLine**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/editorTypes.ts:221

#### Parameters

##### listener

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### onDidRequestGoToSymbol()

> **onDidRequestGoToSymbol**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/editorTypes.ts:222

#### Parameters

##### listener

() => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### onDidScrollChange()

> **onDidScrollChange**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/editorTypes.ts:203

#### Parameters

##### listener

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### onKeyDown()

> **onKeyDown**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/editorTypes.ts:216

#### Parameters

##### listener

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### onKeyUp()

> **onKeyUp**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/editorTypes.ts:217

#### Parameters

##### listener

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### onMouseDown()

> **onMouseDown**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/editorTypes.ts:211

#### Parameters

##### listener

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### onMouseLeave()

> **onMouseLeave**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/editorTypes.ts:214

#### Parameters

##### listener

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### onMouseMove()

> **onMouseMove**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/editorTypes.ts:213

#### Parameters

##### listener

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### onMouseUp()

> **onMouseUp**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/editorTypes.ts:212

#### Parameters

##### listener

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### prevGhostText()

> **prevGhostText**(): `void`

Defined in: browser/editor/editorTypes.ts:268

#### Returns

`void`

***

### pushEditOperations()?

> `optional` **pushEditOperations**(`beforeCursorState`, `editOperations`, `cursorStateComputer?`): [`ISelection`](ISelection.md)[]

Defined in: browser/editor/editorTypes.ts:130

#### Parameters

##### beforeCursorState

[`ISelection`](ISelection.md)[]

##### editOperations

readonly [`IIdentifiedSingleEditOperation`](IIdentifiedSingleEditOperation.md)[]

##### cursorStateComputer?

[`ICursorStateComputer`](../type-aliases/ICursorStateComputer.md)

#### Returns

[`ISelection`](ISelection.md)[]

***

### pushUndoStop()

> **pushUndoStop**(): `boolean`

Defined in: browser/editor/editorTypes.ts:115

#### Returns

`boolean`

***

### registerCommand()

> **registerCommand**(`id`, `handler`, `meta?`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/editor/editorTypes.ts:231

#### Parameters

##### id

`string`

##### handler

[`MonoCommandHandler`](../type-aliases/MonoCommandHandler.md)

##### meta?

`Omit`\<[`MonoRegisteredCommand`](MonoRegisteredCommand.md), `"id"` \| `"handler"`\>

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### removeContentWidget()

> **removeContentWidget**(`widget`): `void`

Defined in: browser/editor/editorTypes.ts:173

#### Parameters

##### widget

[`IContentWidget`](IContentWidget.md)

#### Returns

`void`

***

### removeContextMenuItem()

> **removeContextMenuItem**(`id`): `void`

Defined in: browser/editor/editorTypes.ts:243

#### Parameters

##### id

`string`

#### Returns

`void`

***

### removeKeybinding()

> **removeKeybinding**(`id`): `void`

Defined in: browser/editor/editorTypes.ts:248

#### Parameters

##### id

`string`

#### Returns

`void`

***

### removeOverlayWidget()

> **removeOverlayWidget**(`widget`): `void`

Defined in: browser/editor/editorTypes.ts:176

#### Parameters

##### widget

[`IOverlayWidget`](IOverlayWidget.md)

#### Returns

`void`

***

### restoreViewState()

> **restoreViewState**(`state`): `void`

Defined in: browser/editor/editorTypes.ts:180

#### Parameters

##### state

[`IEditorViewState`](IEditorViewState.md)

#### Returns

`void`

***

### revealFind()

> **revealFind**(): `void`

Defined in: browser/editor/editorTypes.ts:253

#### Returns

`void`

***

### revealLine()

> **revealLine**(`lineNumber`, `scrollType?`): `void`

Defined in: browser/editor/editorTypes.ts:143

#### Parameters

##### lineNumber

`number`

##### scrollType?

`number`

#### Returns

`void`

***

### revealLineInCenter()

> **revealLineInCenter**(`lineNumber`, `scrollType?`): `void`

Defined in: browser/editor/editorTypes.ts:144

#### Parameters

##### lineNumber

`number`

##### scrollType?

`number`

#### Returns

`void`

***

### revealLines()

> **revealLines**(`startLineNumber`, `endLineNumber`, `scrollType?`): `void`

Defined in: browser/editor/editorTypes.ts:145

#### Parameters

##### startLineNumber

`number`

##### endLineNumber

`number`

##### scrollType?

`number`

#### Returns

`void`

***

### revealLinesInCenter()

> **revealLinesInCenter**(`startLineNumber`, `endLineNumber`, `scrollType?`): `void`

Defined in: browser/editor/editorTypes.ts:146

#### Parameters

##### startLineNumber

`number`

##### endLineNumber

`number`

##### scrollType?

`number`

#### Returns

`void`

***

### revealPosition()

> **revealPosition**(`position`, `scrollType?`): `void`

Defined in: browser/editor/editorTypes.ts:147

#### Parameters

##### position

[`IPosition`](IPosition.md)

##### scrollType?

`number`

#### Returns

`void`

***

### revealPositionInCenter()

> **revealPositionInCenter**(`position`, `scrollType?`): `void`

Defined in: browser/editor/editorTypes.ts:148

#### Parameters

##### position

[`IPosition`](IPosition.md)

##### scrollType?

`number`

#### Returns

`void`

***

### revealRange()

> **revealRange**(`range`, `scrollType?`): `void`

Defined in: browser/editor/editorTypes.ts:149

#### Parameters

##### range

`IRange`

##### scrollType?

`number`

#### Returns

`void`

***

### revealRangeInCenter()

> **revealRangeInCenter**(`range`, `scrollType?`): `void`

Defined in: browser/editor/editorTypes.ts:150

#### Parameters

##### range

`IRange`

##### scrollType?

`number`

#### Returns

`void`

***

### revealReplace()

> **revealReplace**(): `void`

Defined in: browser/editor/editorTypes.ts:254

#### Returns

`void`

***

### saveViewState()

> **saveViewState**(): [`IEditorViewState`](IEditorViewState.md)

Defined in: browser/editor/editorTypes.ts:179

#### Returns

[`IEditorViewState`](IEditorViewState.md)

***

### setContext()

> **setContext**(`key`, `value`): `void`

Defined in: browser/editor/editorTypes.ts:230

#### Parameters

##### key

`string`

##### value

`string` \| `number` \| `boolean`

#### Returns

`void`

***

### setContextMenuItems()

> **setContextMenuItems**(`items`): `void`

Defined in: browser/editor/editorTypes.ts:241

#### Parameters

##### items

[`MonoMenuItem`](MonoMenuItem.md)[]

#### Returns

`void`

***

### setContextMenuStyle()

> **setContextMenuStyle**(`style`): `void`

Defined in: browser/editor/editorTypes.ts:244

#### Parameters

##### style

[`MonoMenuStyle`](MonoMenuStyle.md)

#### Returns

`void`

***

### setExternalKeybindingsManaged()

> **setExternalKeybindingsManaged**(`managed`): `void`

Defined in: browser/editor/editorTypes.ts:250

#### Parameters

##### managed

`boolean`

#### Returns

`void`

***

### setGhostTexts()

> **setGhostTexts**(`items`): `void`

Defined in: browser/editor/editorTypes.ts:261

#### Parameters

##### items

readonly [`GhostTextItem`](GhostTextItem.md)[]

#### Returns

`void`

***

### setHiddenAreas()

> **setHiddenAreas**(`ranges`): `void`

Defined in: browser/editor/editorTypes.ts:169

#### Parameters

##### ranges

readonly `IRange`[]

#### Returns

`void`

***

### setLanguageId()

> **setLanguageId**(`id`): `void`

Defined in: browser/editor/editorTypes.ts:119

#### Parameters

##### id

`string`

#### Returns

`void`

***

### setModel()

> **setModel**(`model`): `void`

Defined in: browser/editor/editorTypes.ts:123

#### Parameters

##### model

[`IMonoTextModel`](IMonoTextModel.md)

#### Returns

`void`

***

### setModelMarkers()

> **setModelMarkers**(`owner`, `markers`): `void`

Defined in: browser/editor/editorTypes.ts:238

#### Parameters

##### owner

`string`

##### markers

[`IMarkerData`](IMarkerData.md)[]

#### Returns

`void`

***

### setPosition()

> **setPosition**(`positionOrLine`, `column?`): `void`

Defined in: browser/editor/editorTypes.ts:137

#### Parameters

##### positionOrLine

`number` \| [`IPosition`](IPosition.md)

##### column?

`number`

#### Returns

`void`

***

### setScrollLeft()

> **setScrollLeft**(`scrollLeft`, `scrollType?`): `void`

Defined in: browser/editor/editorTypes.ts:155

#### Parameters

##### scrollLeft

`number`

##### scrollType?

`number`

#### Returns

`void`

***

### setScrollPosition()

> **setScrollPosition**(`pos`, `scrollType?`): `void`

Defined in: browser/editor/editorTypes.ts:156

#### Parameters

##### pos

###### scrollLeft?

`number`

###### scrollTop?

`number`

##### scrollType?

`number`

#### Returns

`void`

***

### setScrollTop()

> **setScrollTop**(`scrollTop`, `scrollType?`): `void`

Defined in: browser/editor/editorTypes.ts:153

#### Parameters

##### scrollTop

`number`

##### scrollType?

`number`

#### Returns

`void`

***

### setSelection()

> **setSelection**(`selection`): `void`

Defined in: browser/editor/editorTypes.ts:139

#### Parameters

##### selection

[`ISelection`](ISelection.md)

#### Returns

`void`

***

### setSelections()

> **setSelections**(`selections`): `void`

Defined in: browser/editor/editorTypes.ts:141

#### Parameters

##### selections

[`ISelection`](ISelection.md)[]

#### Returns

`void`

***

### setStickyScroll()

> **setStickyScroll**(`opts`): `void`

Defined in: browser/editor/editorTypes.ts:252

#### Parameters

##### opts

[`MonoStickyScrollOptions`](MonoStickyScrollOptions.md)

#### Returns

`void`

***

### setTheme()

> **setTheme**(`theme`): `void`

Defined in: browser/editor/editorTypes.ts:191

#### Parameters

##### theme

`string` \| `Partial`\<[`MonoEditorTheme`](MonoEditorTheme.md)\>

#### Returns

`void`

***

### setValue()

> **setValue**(`value`): `void`

Defined in: browser/editor/editorTypes.ts:117

#### Parameters

##### value

`string`

#### Returns

`void`

***

### showContextMenu()

> **showContextMenu**(): `void`

Defined in: browser/editor/editorTypes.ts:246

#### Returns

`void`

***

### toggleFoldAtLine()

> **toggleFoldAtLine**(`lineNumber`): `void`

Defined in: browser/editor/editorTypes.ts:258

#### Parameters

##### lineNumber

`number`

#### Returns

`void`

***

### trigger()

> **trigger**(`source`, `handlerId`, `payload?`): `void`

Defined in: browser/editor/editorTypes.ts:228

#### Parameters

##### source

`string`

##### handlerId

`string`

##### payload?

`unknown`

#### Returns

`void`

***

### unfoldAll()

> **unfoldAll**(): `void`

Defined in: browser/editor/editorTypes.ts:257

#### Returns

`void`

***

### updateOptions()

> **updateOptions**(`options`): `void`

Defined in: browser/editor/editorTypes.ts:188

#### Parameters

##### options

`Partial`\<[`MonoEditorOptions`](MonoEditorOptions.md)\>

#### Returns

`void`
