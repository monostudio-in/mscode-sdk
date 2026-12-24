# Variable: editor

> `const` **editor**: `object`

Defined in: api/editor.api.ts:127

Monaco-compatible `editor` namespace facade backed by `@monostudio/editor`.

## Type Declaration

### ContentWidgetPositionPreference

> **ContentWidgetPositionPreference**: `object`

Positioning preference for content widgets (matches Monaco ContentWidgetPositionPreference).

#### ContentWidgetPositionPreference.ABOVE

> `readonly` **ABOVE**: `1` = `1`

#### ContentWidgetPositionPreference.BELOW

> `readonly` **BELOW**: `2` = `2`

#### ContentWidgetPositionPreference.EXACT

> `readonly` **EXACT**: `0` = `0`

### EndOfLineSequence

> **EndOfLineSequence**: `object`

End-of-line sequence (matches Monaco EndOfLineSequence).

#### EndOfLineSequence.CRLF

> `readonly` **CRLF**: `1` = `1`

#### EndOfLineSequence.LF

> `readonly` **LF**: `0` = `0`

### MouseTargetType

> **MouseTargetType**: `object`

Hit-test target kind returned by `getTargetAtClientPoint` & mouse events (matches Monaco MouseTargetType).

#### MouseTargetType.CONTENT\_EMPTY

> `readonly` **CONTENT\_EMPTY**: `7` = `7`

#### MouseTargetType.CONTENT\_TEXT

> `readonly` **CONTENT\_TEXT**: `6` = `6`

#### MouseTargetType.CONTENT\_VIEW\_ZONE

> `readonly` **CONTENT\_VIEW\_ZONE**: `8` = `8`

#### MouseTargetType.CONTENT\_WIDGET

> `readonly` **CONTENT\_WIDGET**: `9` = `9`

#### MouseTargetType.GUTTER\_GLYPH\_MARGIN

> `readonly` **GUTTER\_GLYPH\_MARGIN**: `2` = `2`

#### MouseTargetType.GUTTER\_LINE\_DECORATIONS

> `readonly` **GUTTER\_LINE\_DECORATIONS**: `4` = `4`

#### MouseTargetType.GUTTER\_LINE\_NUMBERS

> `readonly` **GUTTER\_LINE\_NUMBERS**: `3` = `3`

#### MouseTargetType.GUTTER\_VIEW\_ZONE

> `readonly` **GUTTER\_VIEW\_ZONE**: `5` = `5`

#### MouseTargetType.OUTSIDE\_EDITOR

> `readonly` **OUTSIDE\_EDITOR**: `13` = `13`

#### MouseTargetType.OVERLAY\_WIDGET

> `readonly` **OVERLAY\_WIDGET**: `12` = `12`

#### MouseTargetType.OVERVIEW\_RULER

> `readonly` **OVERVIEW\_RULER**: `10` = `10`

#### MouseTargetType.SCROLLBAR

> `readonly` **SCROLLBAR**: `11` = `11`

#### MouseTargetType.TEXTAREA

> `readonly` **TEXTAREA**: `1` = `1`

#### MouseTargetType.UNKNOWN

> `readonly` **UNKNOWN**: `0` = `0`

### OverlayWidgetPositionPreference

> **OverlayWidgetPositionPreference**: `object`

Positioning preference for overlay widgets (matches Monaco OverlayWidgetPositionPreference).

#### OverlayWidgetPositionPreference.BOTTOM\_RIGHT\_CORNER

> `readonly` **BOTTOM\_RIGHT\_CORNER**: `1` = `1`

#### OverlayWidgetPositionPreference.TOP\_CENTER

> `readonly` **TOP\_CENTER**: `2` = `2`

#### OverlayWidgetPositionPreference.TOP\_RIGHT\_CORNER

> `readonly` **TOP\_RIGHT\_CORNER**: `0` = `0`

### ScrollType

> **ScrollType**: `object`

Scroll animation mode (matches Monaco ScrollType).

#### ScrollType.Immediate

> `readonly` **Immediate**: `1` = `1`

#### ScrollType.Smooth

> `readonly` **Smooth**: `0` = `0`

### TrackedRangeStickiness

> **TrackedRangeStickiness**: `object`

Decoration range stickiness when typing at range edges (matches Monaco TrackedRangeStickiness).

#### TrackedRangeStickiness.AlwaysGrowsWhenTypingAtEdges

> `readonly` **AlwaysGrowsWhenTypingAtEdges**: `0` = `0`

#### TrackedRangeStickiness.GrowsOnlyWhenTypingAfter

> `readonly` **GrowsOnlyWhenTypingAfter**: `3` = `3`

#### TrackedRangeStickiness.GrowsOnlyWhenTypingBefore

> `readonly` **GrowsOnlyWhenTypingBefore**: `2` = `2`

#### TrackedRangeStickiness.NeverGrowsWhenTypingAtEdges

> `readonly` **NeverGrowsWhenTypingAtEdges**: `1` = `1`

### colorize()

> **colorize**(`text`, `languageId`): `Promise`\<`string`\>

#### Parameters

##### text

`string`

##### languageId

`string`

#### Returns

`Promise`\<`string`\>

### colorizeElement()

> **colorizeElement**(`domNode`, `options?`): `Promise`\<`void`\>

#### Parameters

##### domNode

`HTMLElement`

##### options?

###### mimeType?

`string`

###### tabSize?

`number`

#### Returns

`Promise`\<`void`\>

### create()

> **create**(`domElement`, `options?`): [`IMonoEditor`](../interfaces/IMonoEditor.md)

#### Parameters

##### domElement

`HTMLElement`

##### options?

[`MonoEditorOptions`](../interfaces/MonoEditorOptions.md)

#### Returns

[`IMonoEditor`](../interfaces/IMonoEditor.md)

### createDiffEditor()

> **createDiffEditor**(`domElement`, `options?`): [`IMonoDiffEditor`](../interfaces/IMonoDiffEditor.md)

#### Parameters

##### domElement

`HTMLElement`

##### options?

[`MonoDiffEditorOptions`](../interfaces/MonoDiffEditorOptions.md)

#### Returns

[`IMonoDiffEditor`](../interfaces/IMonoDiffEditor.md)

### createDiffNavigator()

> **createDiffNavigator**(`diffEditor`, `opts?`): [`IDiffNavigator`](../interfaces/IDiffNavigator.md)

#### Parameters

##### diffEditor

[`IMonoDiffEditor`](../interfaces/IMonoDiffEditor.md)

##### opts?

[`IDiffNavigatorOptions`](../interfaces/IDiffNavigatorOptions.md)

#### Returns

[`IDiffNavigator`](../interfaces/IDiffNavigator.md)

### createModel()

> **createModel**(`value`, `language?`, `uri?`): [`IStandaloneTextModel`](../interfaces/IStandaloneTextModel.md)

#### Parameters

##### value

`string`

##### language?

`string`

##### uri?

[`Uri`](../classes/Uri.md)

#### Returns

[`IStandaloneTextModel`](../interfaces/IStandaloneTextModel.md)

### defineTheme()

> **defineTheme**(`themeName`, `themeData`): `void`

#### Parameters

##### themeName

`string`

##### themeData

[`MonoStandaloneThemeData`](../interfaces/MonoStandaloneThemeData.md)

#### Returns

`void`

### getEditors()

> **getEditors**(): [`IMonoEditor`](../interfaces/IMonoEditor.md)[]

#### Returns

[`IMonoEditor`](../interfaces/IMonoEditor.md)[]

### getModel()

> **getModel**(`uri`): [`IStandaloneTextModel`](../interfaces/IStandaloneTextModel.md)

#### Parameters

##### uri

[`Uri`](../classes/Uri.md)

#### Returns

[`IStandaloneTextModel`](../interfaces/IStandaloneTextModel.md)

### getModelMarkers()

> **getModelMarkers**(`filter?`): [`IMarker`](../interfaces/IMarker.md)[]

#### Parameters

##### filter?

###### owner?

`string`

###### resource?

[`Uri`](../classes/Uri.md)

###### take?

`number`

#### Returns

[`IMarker`](../interfaces/IMarker.md)[]

### getModels()

> **getModels**(): [`IStandaloneTextModel`](../interfaces/IStandaloneTextModel.md)[]

#### Returns

[`IStandaloneTextModel`](../interfaces/IStandaloneTextModel.md)[]

### onDidChangeMarkers()

> **onDidChangeMarkers**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Parameters

##### listener

(`resources`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

### onDidChangeModelLanguage()

> **onDidChangeModelLanguage**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Parameters

##### listener

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

### onDidCreateDiffEditor()

> **onDidCreateDiffEditor**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Parameters

##### listener

(`diffEditor`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

### onDidCreateEditor()

> **onDidCreateEditor**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Parameters

##### listener

(`editor`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

### onDidCreateModel()

> **onDidCreateModel**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Parameters

##### listener

(`model`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

### onWillDisposeModel()

> **onWillDisposeModel**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Parameters

##### listener

(`model`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

### registerEditorOpener()

> **registerEditorOpener**(`opener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Parameters

##### opener

[`ICodeEditorOpener`](../interfaces/ICodeEditorOpener.md)

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

### setModelLanguage()

> **setModelLanguage**(`model`, `languageId`): `void`

#### Parameters

##### model

[`IMonoTextModel`](../interfaces/IMonoTextModel.md)

##### languageId

`string`

#### Returns

`void`

### setModelMarkers()

> **setModelMarkers**(`modelOrEditor`, `owner`, `markers`): `void`

#### Parameters

##### modelOrEditor

[`IMonoTextModel`](../interfaces/IMonoTextModel.md) \| [`IMonoEditor`](../interfaces/IMonoEditor.md)

##### owner

`string`

##### markers

[`IMarkerData`](../interfaces/IMarkerData.md)[]

#### Returns

`void`

### setTheme()

> **setTheme**(`themeName`): `void`

#### Parameters

##### themeName

`string`

#### Returns

`void`

### tokenize()

> **tokenize**(`text`, `languageId`): [`MonoToken`](../interfaces/MonoToken.md)[][]

#### Parameters

##### text

`string`

##### languageId

`string`

#### Returns

[`MonoToken`](../interfaces/MonoToken.md)[][]
