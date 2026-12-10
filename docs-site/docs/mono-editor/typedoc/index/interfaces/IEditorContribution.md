# Interface: IEditorContribution

Defined in: browser/editor/editorTypes.ts:308

Lifecycle interface implemented by every self-contained feature in `src/contrib/`.

## Properties

### id

> `readonly` **id**: `string`

Defined in: browser/editor/editorTypes.ts:309

## Methods

### dispose()

> **dispose**(): `void`

Defined in: browser/editor/editorTypes.ts:310

#### Returns

`void`

***

### onColorSwatchClick()?

> `optional` **onColorSwatchClick**(`hit`): `void`

Defined in: browser/editor/editorTypes.ts:326

#### Parameters

##### hit

[`ColorHit`](ColorHit.md)

#### Returns

`void`

***

### onCursorChange()?

> `optional` **onCursorChange**(`source`, `keepSuggest?`): `void`

Defined in: browser/editor/editorTypes.ts:314

#### Parameters

##### source

`string`

##### keepSuggest?

`boolean`

#### Returns

`void`

***

### onFoldToggle()?

> `optional` **onFoldToggle**(`lineNumber`): `void`

Defined in: browser/editor/editorTypes.ts:329

#### Parameters

##### lineNumber

`number`

#### Returns

`void`

***

### onHandleTapMeta()?

> `optional` **onHandleTapMeta**(`handleType`): `void`

Defined in: browser/editor/editorTypes.ts:331

#### Parameters

##### handleType

`"end"` \| `"start"` \| `"cursor"`

#### Returns

`void`

***

### onInlayHintClick()?

> `optional` **onInlayHintClick**(`hit`, `meta?`): `void`

Defined in: browser/editor/editorTypes.ts:327

#### Parameters

##### hit

[`InlayHintHit`](InlayHintHit.md)

##### meta?

`InlayHintClickMeta`

#### Returns

`void`

***

### onInputChange()?

> `optional` **onInputChange**(`ev`): `void`

Defined in: browser/editor/editorTypes.ts:313

#### Parameters

##### ev

`KeyboardChangeEvent`

#### Returns

`void`

***

### onKeyDown()?

> `optional` **onKeyDown**(`e`): `boolean`

Defined in: browser/editor/editorTypes.ts:324

#### Parameters

##### e

`KeyboardEvent`

#### Returns

`boolean`

***

### onLayout()?

> `optional` **onLayout**(): `void`

Defined in: browser/editor/editorTypes.ts:323

#### Returns

`void`

***

### onLinkClick()?

> `optional` **onLinkClick**(`hit`, `e`): `void`

Defined in: browser/editor/editorTypes.ts:328

#### Parameters

##### hit

[`LinkHit`](LinkHit.md)

##### e

`PointerEvent`

#### Returns

`void`

***

### onMarkersChange()?

> `optional` **onMarkersChange**(): `void`

Defined in: browser/editor/editorTypes.ts:320

#### Returns

`void`

***

### onModelChange()?

> `optional` **onModelChange**(`model`): `void`

Defined in: browser/editor/editorTypes.ts:311

#### Parameters

##### model

[`TextModel`](../classes/TextModel.md)

#### Returns

`void`

***

### onModelContentChange()?

> `optional` **onModelContentChange**(`versionId`, `change?`): `void`

Defined in: browser/editor/editorTypes.ts:312

#### Parameters

##### versionId

`number`

##### change?

`ModelChange`

#### Returns

`void`

***

### onOptionsChange()?

> `optional` **onOptionsChange**(`patch`): `void`

Defined in: browser/editor/editorTypes.ts:319

#### Parameters

##### patch

`Partial`\<[`MonoEditorOptions`](MonoEditorOptions.md)\>

#### Returns

`void`

***

### onOutsidePointerDown()?

> `optional` **onOutsidePointerDown**(): `void`

Defined in: browser/editor/editorTypes.ts:321

#### Returns

`void`

***

### onPaint()?

> `optional` **onPaint**(): `void`

Defined in: browser/editor/editorTypes.ts:322

#### Returns

`void`

***

### onPointerInteract()?

> `optional` **onPointerInteract**(`kind`): `void`

Defined in: browser/editor/editorTypes.ts:317

#### Parameters

##### kind

`PointerInteractKind`

#### Returns

`void`

***

### onPointerTapMeta()?

> `optional` **onPointerTapMeta**(`info`): `void`

Defined in: browser/editor/editorTypes.ts:330

#### Parameters

##### info

###### clientX

`number`

###### clientY

`number`

###### pointerType

`string`

#### Returns

`void`

***

### onScroll()?

> `optional` **onScroll**(): `void`

Defined in: browser/editor/editorTypes.ts:315

#### Returns

`void`

***

### onScrollEnd()?

> `optional` **onScrollEnd**(): `void`

Defined in: browser/editor/editorTypes.ts:316

#### Returns

`void`

***

### onThemeChange()?

> `optional` **onThemeChange**(`widgetTheme`, `editorTheme`): `void`

Defined in: browser/editor/editorTypes.ts:318

#### Parameters

##### widgetTheme

[`ResolvedWidgetTheme`](ResolvedWidgetTheme.md)

##### editorTheme

[`MonoEditorTheme`](MonoEditorTheme.md)

#### Returns

`void`

***

### shouldAllowWheelTarget()?

> `optional` **shouldAllowWheelTarget**(`target`): `boolean`

Defined in: browser/editor/editorTypes.ts:325

#### Parameters

##### target

`Node`

#### Returns

`boolean`
