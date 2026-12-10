# Class: MonoDiffEditor

Defined in: browser/diff/MonoDiffEditor.ts:68

Dual-MonoEditor Diff Editor with Monaco `IStandaloneDiffEditor` parity:
 - Two real `MonoEditor` instances (`originalEditor`, `modifiedEditor`) with syntax highlighting,
   selection, find, folding, touch, and independent horizontal scrolling per pane
 - Pixel-aligned bidirectional vertical scroll sync via filler view zones (`changeViewZones`)
 - Modified pane editable by default (`readOnly: false`), original read-only unless `originalEditable: true`
 - Responsive inline mode (`renderSideBySideInlineBreakpoint: 900`) using highlighted deleted view zones
 - Live debounced re-diff, character-level highlights, margin revert actions, and hideUnchangedRegions

## Implements

- [`IMonoDiffEditor`](../interfaces/IMonoDiffEditor.md)

## Constructors

### Constructor

> **new MonoDiffEditor**(`host`, `options?`): `MonoDiffEditor`

Defined in: browser/diff/MonoDiffEditor.ts:100

#### Parameters

##### host

`HTMLElement`

##### options?

[`MonoDiffEditorOptions`](../interfaces/MonoDiffEditorOptions.md) = `{}`

#### Returns

`MonoDiffEditor`

## Methods

### accessibleDiffViewerNext()

> **accessibleDiffViewerNext**(): `void`

Defined in: browser/diff/MonoDiffEditor.ts:333

#### Returns

`void`

#### Implementation of

[`IMonoDiffEditor`](../interfaces/IMonoDiffEditor.md).[`accessibleDiffViewerNext`](../interfaces/IMonoDiffEditor.md#accessiblediffviewernext)

***

### accessibleDiffViewerPrev()

> **accessibleDiffViewerPrev**(): `void`

Defined in: browser/diff/MonoDiffEditor.ts:334

#### Returns

`void`

#### Implementation of

[`IMonoDiffEditor`](../interfaces/IMonoDiffEditor.md).[`accessibleDiffViewerPrev`](../interfaces/IMonoDiffEditor.md#accessiblediffviewerprev)

***

### dispose()

> **dispose**(): `void`

Defined in: browser/diff/MonoDiffEditor.ts:356

#### Returns

`void`

#### Implementation of

[`IMonoDiffEditor`](../interfaces/IMonoDiffEditor.md).[`dispose`](../interfaces/IMonoDiffEditor.md#dispose)

***

### focus()

> **focus**(): `void`

Defined in: browser/diff/MonoDiffEditor.ts:298

#### Returns

`void`

#### Implementation of

[`IMonoDiffEditor`](../interfaces/IMonoDiffEditor.md).[`focus`](../interfaces/IMonoDiffEditor.md#focus)

***

### getContainerDomNode()

> **getContainerDomNode**(): `HTMLElement`

Defined in: browser/diff/MonoDiffEditor.ts:191

#### Returns

`HTMLElement`

#### Implementation of

[`IMonoDiffEditor`](../interfaces/IMonoDiffEditor.md).[`getContainerDomNode`](../interfaces/IMonoDiffEditor.md#getcontainerdomnode)

***

### getDiffComputationResult()

> **getDiffComputationResult**(): [`IDiffComputationResult`](../interfaces/IDiffComputationResult.md)

Defined in: browser/diff/MonoDiffEditor.ts:230

#### Returns

[`IDiffComputationResult`](../interfaces/IDiffComputationResult.md)

#### Implementation of

[`IMonoDiffEditor`](../interfaces/IMonoDiffEditor.md).[`getDiffComputationResult`](../interfaces/IMonoDiffEditor.md#getdiffcomputationresult)

***

### getEditorType()

> **getEditorType**(): `string`

Defined in: browser/diff/MonoDiffEditor.ts:190

#### Returns

`string`

#### Implementation of

[`IMonoDiffEditor`](../interfaces/IMonoDiffEditor.md).[`getEditorType`](../interfaces/IMonoDiffEditor.md#geteditortype)

***

### getId()

> **getId**(): `string`

Defined in: browser/diff/MonoDiffEditor.ts:189

#### Returns

`string`

#### Implementation of

[`IMonoDiffEditor`](../interfaces/IMonoDiffEditor.md).[`getId`](../interfaces/IMonoDiffEditor.md#getid)

***

### getLineChanges()

> **getLineChanges**(): [`ILineChange`](../interfaces/ILineChange.md)[]

Defined in: browser/diff/MonoDiffEditor.ts:222

#### Returns

[`ILineChange`](../interfaces/ILineChange.md)[]

#### Implementation of

[`IMonoDiffEditor`](../interfaces/IMonoDiffEditor.md).[`getLineChanges`](../interfaces/IMonoDiffEditor.md#getlinechanges)

***

### getModel()

> **getModel**(): [`IDiffEditorModel`](../interfaces/IDiffEditorModel.md)

Defined in: browser/diff/MonoDiffEditor.ts:220

#### Returns

[`IDiffEditorModel`](../interfaces/IDiffEditorModel.md)

#### Implementation of

[`IMonoDiffEditor`](../interfaces/IMonoDiffEditor.md).[`getModel`](../interfaces/IMonoDiffEditor.md#getmodel)

***

### getModifiedEditor()

> **getModifiedEditor**(): [`IMonoEditor`](../interfaces/IMonoEditor.md)

Defined in: browser/diff/MonoDiffEditor.ts:193

#### Returns

[`IMonoEditor`](../interfaces/IMonoEditor.md)

#### Implementation of

[`IMonoDiffEditor`](../interfaces/IMonoDiffEditor.md).[`getModifiedEditor`](../interfaces/IMonoDiffEditor.md#getmodifiededitor)

***

### getOriginalEditor()

> **getOriginalEditor**(): [`IMonoEditor`](../interfaces/IMonoEditor.md)

Defined in: browser/diff/MonoDiffEditor.ts:192

#### Returns

[`IMonoEditor`](../interfaces/IMonoEditor.md)

#### Implementation of

[`IMonoDiffEditor`](../interfaces/IMonoDiffEditor.md).[`getOriginalEditor`](../interfaces/IMonoDiffEditor.md#getoriginaleditor)

***

### goToDiff()

> **goToDiff**(`target`): `void`

Defined in: browser/diff/MonoDiffEditor.ts:315

#### Parameters

##### target

`"next"` \| `"previous"`

#### Returns

`void`

#### Implementation of

[`IMonoDiffEditor`](../interfaces/IMonoDiffEditor.md).[`goToDiff`](../interfaces/IMonoDiffEditor.md#gotodiff)

***

### hasTextFocus()

> **hasTextFocus**(): `boolean`

Defined in: browser/diff/MonoDiffEditor.ts:299

#### Returns

`boolean`

#### Implementation of

[`IMonoDiffEditor`](../interfaces/IMonoDiffEditor.md).[`hasTextFocus`](../interfaces/IMonoDiffEditor.md#hastextfocus)

***

### layout()

> **layout**(`dimension?`): `void`

Defined in: browser/diff/MonoDiffEditor.ts:283

#### Parameters

##### dimension?

[`IDimension`](../interfaces/IDimension.md)

#### Returns

`void`

#### Implementation of

[`IMonoDiffEditor`](../interfaces/IMonoDiffEditor.md).[`layout`](../interfaces/IMonoDiffEditor.md#layout)

***

### onDidChangeModel()

> **onDidChangeModel**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/diff/MonoDiffEditor.ts:341

#### Parameters

##### listener

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Implementation of

[`IMonoDiffEditor`](../interfaces/IMonoDiffEditor.md).[`onDidChangeModel`](../interfaces/IMonoDiffEditor.md#ondidchangemodel)

***

### onDidContentSizeChange()

> **onDidContentSizeChange**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/diff/MonoDiffEditor.ts:346

#### Parameters

##### listener

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Implementation of

[`IMonoDiffEditor`](../interfaces/IMonoDiffEditor.md).[`onDidContentSizeChange`](../interfaces/IMonoDiffEditor.md#ondidcontentsizechange)

***

### onDidDispose()

> **onDidDispose**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/diff/MonoDiffEditor.ts:351

#### Parameters

##### listener

() => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Implementation of

[`IMonoDiffEditor`](../interfaces/IMonoDiffEditor.md).[`onDidDispose`](../interfaces/IMonoDiffEditor.md#ondiddispose)

***

### onDidUpdateDiff()

> **onDidUpdateDiff**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: browser/diff/MonoDiffEditor.ts:336

#### Parameters

##### listener

(`result`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Implementation of

[`IMonoDiffEditor`](../interfaces/IMonoDiffEditor.md).[`onDidUpdateDiff`](../interfaces/IMonoDiffEditor.md#ondidupdatediff)

***

### restoreViewState()

> **restoreViewState**(`state`): `void`

Defined in: browser/diff/MonoDiffEditor.ts:309

#### Parameters

##### state

[`IDiffEditorViewState`](../interfaces/IDiffEditorViewState.md)

#### Returns

`void`

#### Implementation of

[`IMonoDiffEditor`](../interfaces/IMonoDiffEditor.md).[`restoreViewState`](../interfaces/IMonoDiffEditor.md#restoreviewstate)

***

### revealFirstDiff()

> **revealFirstDiff**(): `void`

Defined in: browser/diff/MonoDiffEditor.ts:326

#### Returns

`void`

#### Implementation of

[`IMonoDiffEditor`](../interfaces/IMonoDiffEditor.md).[`revealFirstDiff`](../interfaces/IMonoDiffEditor.md#revealfirstdiff)

***

### saveViewState()

> **saveViewState**(): [`IDiffEditorViewState`](../interfaces/IDiffEditorViewState.md)

Defined in: browser/diff/MonoDiffEditor.ts:301

#### Returns

[`IDiffEditorViewState`](../interfaces/IDiffEditorViewState.md)

#### Implementation of

[`IMonoDiffEditor`](../interfaces/IMonoDiffEditor.md).[`saveViewState`](../interfaces/IMonoDiffEditor.md#saveviewstate)

***

### setModel()

> **setModel**(`model`): `void`

Defined in: browser/diff/MonoDiffEditor.ts:195

#### Parameters

##### model

[`IDiffEditorModel`](../interfaces/IDiffEditorModel.md)

#### Returns

`void`

#### Implementation of

[`IMonoDiffEditor`](../interfaces/IMonoDiffEditor.md).[`setModel`](../interfaces/IMonoDiffEditor.md#setmodel)

***

### updateOptions()

> **updateOptions**(`patch`): `void`

Defined in: browser/diff/MonoDiffEditor.ts:234

#### Parameters

##### patch

`Partial`\<[`MonoDiffEditorOptions`](../interfaces/MonoDiffEditorOptions.md)\>

#### Returns

`void`

#### Implementation of

[`IMonoDiffEditor`](../interfaces/IMonoDiffEditor.md).[`updateOptions`](../interfaces/IMonoDiffEditor.md#updateoptions)
