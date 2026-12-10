# Interface: IMonoDiffEditor

Defined in: browser/diff/diffTypes.ts:97

## Methods

### accessibleDiffViewerNext()

> **accessibleDiffViewerNext**(): `void`

Defined in: browser/diff/diffTypes.ts:115

#### Returns

`void`

***

### accessibleDiffViewerPrev()

> **accessibleDiffViewerPrev**(): `void`

Defined in: browser/diff/diffTypes.ts:116

#### Returns

`void`

***

### dispose()

> **dispose**(): `void`

Defined in: browser/diff/diffTypes.ts:121

#### Returns

`void`

***

### focus()

> **focus**(): `void`

Defined in: browser/diff/diffTypes.ts:109

#### Returns

`void`

***

### getContainerDomNode()

> **getContainerDomNode**(): `HTMLElement`

Defined in: browser/diff/diffTypes.ts:100

#### Returns

`HTMLElement`

***

### getDiffComputationResult()

> **getDiffComputationResult**(): [`IDiffComputationResult`](IDiffComputationResult.md)

Defined in: browser/diff/diffTypes.ts:106

#### Returns

[`IDiffComputationResult`](IDiffComputationResult.md)

***

### getEditorType()

> **getEditorType**(): `string`

Defined in: browser/diff/diffTypes.ts:99

#### Returns

`string`

***

### getId()

> **getId**(): `string`

Defined in: browser/diff/diffTypes.ts:98

#### Returns

`string`

***

### getLineChanges()

> **getLineChanges**(): [`ILineChange`](ILineChange.md)[]

Defined in: browser/diff/diffTypes.ts:105

#### Returns

[`ILineChange`](ILineChange.md)[]

***

### getModel()

> **getModel**(): [`IDiffEditorModel`](IDiffEditorModel.md)

Defined in: browser/diff/diffTypes.ts:104

#### Returns

[`IDiffEditorModel`](IDiffEditorModel.md)

***

### getModifiedEditor()

> **getModifiedEditor**(): [`IMonoEditor`](IMonoEditor.md)

Defined in: browser/diff/diffTypes.ts:102

#### Returns

[`IMonoEditor`](IMonoEditor.md)

***

### getOriginalEditor()

> **getOriginalEditor**(): [`IMonoEditor`](IMonoEditor.md)

Defined in: browser/diff/diffTypes.ts:101

#### Returns

[`IMonoEditor`](IMonoEditor.md)

***

### goToDiff()

> **goToDiff**(`target`): `void`

Defined in: browser/diff/diffTypes.ts:113

#### Parameters

##### target

`"next"` \| `"previous"`

#### Returns

`void`

***

### hasTextFocus()

> **hasTextFocus**(): `boolean`

Defined in: browser/diff/diffTypes.ts:110

#### Returns

`boolean`

***

### layout()

> **layout**(`dimension?`): `void`

Defined in: browser/diff/diffTypes.ts:108

#### Parameters

##### dimension?

[`IDimension`](IDimension.md)

#### Returns

`void`

***

### onDidChangeModel()

> **onDidChangeModel**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/diff/diffTypes.ts:118

#### Parameters

##### listener

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### onDidContentSizeChange()

> **onDidContentSizeChange**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/diff/diffTypes.ts:119

#### Parameters

##### listener

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### onDidDispose()

> **onDidDispose**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/diff/diffTypes.ts:120

#### Parameters

##### listener

() => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### onDidUpdateDiff()

> **onDidUpdateDiff**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/diff/diffTypes.ts:117

#### Parameters

##### listener

(`result`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### restoreViewState()

> **restoreViewState**(`state`): `void`

Defined in: browser/diff/diffTypes.ts:112

#### Parameters

##### state

[`IDiffEditorViewState`](IDiffEditorViewState.md)

#### Returns

`void`

***

### revealFirstDiff()

> **revealFirstDiff**(): `void`

Defined in: browser/diff/diffTypes.ts:114

#### Returns

`void`

***

### saveViewState()

> **saveViewState**(): [`IDiffEditorViewState`](IDiffEditorViewState.md)

Defined in: browser/diff/diffTypes.ts:111

#### Returns

[`IDiffEditorViewState`](IDiffEditorViewState.md)

***

### setModel()

> **setModel**(`model`): `void`

Defined in: browser/diff/diffTypes.ts:103

#### Parameters

##### model

[`IDiffEditorModel`](IDiffEditorModel.md)

#### Returns

`void`

***

### updateOptions()

> **updateOptions**(`options`): `void`

Defined in: browser/diff/diffTypes.ts:107

#### Parameters

##### options

`Partial`\<[`MonoDiffEditorOptions`](MonoDiffEditorOptions.md)\>

#### Returns

`void`
