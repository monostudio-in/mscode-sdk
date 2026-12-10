# Class: ReferencesPeekView

Defined in: contrib/referencesPeek/ReferencesPeekView.ts:60

VS Code-faithful Inline References Peek View:
- Embedded directly in the editor's inline view zone (scrolls naturally with the document)
- Top accent border with an upward triangle notch pointing directly at the selected keyword
  and tracking horizontal scroll (`scrollLeft`)
- Header: `<fileName>` `<dirPath> - References (<count>)` + `×` close button
- Left pane (~64%): Real live embedded MonoEditor sharing the exact backing TextModel
  (bi-directional live edits between main editor & peek editor)
- Right pane (~36%): Scrollable reference list with highlighted match spans; clicking a row
  jumps the left peek editor straight to that line
- Stays open during scrolling until `×` is clicked, Escape is pressed, or the file switches.

## Constructors

### Constructor

> **new ReferencesPeekView**(`host`): `ReferencesPeekView`

Defined in: contrib/referencesPeek/ReferencesPeekView.ts:84

#### Parameters

##### host

`HTMLElement`

#### Returns

`ReferencesPeekView`

## Methods

### applyTheme()

> **applyTheme**(`theme`): `void`

Defined in: contrib/referencesPeek/ReferencesPeekView.ts:112

#### Parameters

##### theme

[`ResolvedWidgetTheme`](../interfaces/ResolvedWidgetTheme.md)

#### Returns

`void`

***

### close()

> **close**(`notify?`): `void`

Defined in: contrib/referencesPeek/ReferencesPeekView.ts:426

#### Parameters

##### notify?

`boolean` = `true`

#### Returns

`void`

***

### dispose()

> **dispose**(): `void`

Defined in: contrib/referencesPeek/ReferencesPeekView.ts:453

#### Returns

`void`

***

### getAnchor()

> **getAnchor**(): `object`

Defined in: contrib/referencesPeek/ReferencesPeekView.ts:96

#### Returns

`object`

##### column

> **column**: `number`

##### endColumn

> **endColumn**: `number`

##### lineNumber

> **lineNumber**: `number`

***

### getElement()

> **getElement**(): `HTMLDivElement`

Defined in: contrib/referencesPeek/ReferencesPeekView.ts:108

#### Returns

`HTMLDivElement`

***

### getHeight()

> **getHeight**(): `number`

Defined in: contrib/referencesPeek/ReferencesPeekView.ts:92

#### Returns

`number`

***

### getPeekEditor()

> **getPeekEditor**(): `PeekCodeEditorLike`

Defined in: contrib/referencesPeek/ReferencesPeekView.ts:104

#### Returns

`PeekCodeEditorLike`

***

### isVisible()

> **isVisible**(): `boolean`

Defined in: contrib/referencesPeek/ReferencesPeekView.ts:88

#### Returns

`boolean`

***

### open()

> **open**(`opts`): `void`

Defined in: contrib/referencesPeek/ReferencesPeekView.ts:136

#### Parameters

##### opts

###### anchorColumn

`number`

###### anchorEndColumn?

`number`

###### anchorLine

`number`

###### callbacks

[`ReferencesPeekCallbacks`](../interfaces/ReferencesPeekCallbacks.md)

###### heightPx?

`number`

###### items

[`PeekReferenceItem`](../interfaces/PeekReferenceItem.md)[]

###### model

[`TextModel`](TextModel.md)

#### Returns

`void`

***

### selectIndex()

> **selectIndex**(`idx`, `focusPeek?`): `void`

Defined in: contrib/referencesPeek/ReferencesPeekView.ts:408

#### Parameters

##### idx

`number`

##### focusPeek?

`boolean` = `false`

#### Returns

`void`

***

### syncPosition()

> **syncPosition**(`rect`): `void`

Defined in: contrib/referencesPeek/ReferencesPeekView.ts:391

Syncs the peek view's vertical position with the inline view zone and moves the
top triangle notch horizontally with `scrollLeft` so it always points to the symbol.

#### Parameters

##### rect

###### height

`number`

###### pointerX

`number`

###### rightInset?

`number`

###### top

`number`

###### topInset?

`number`

###### viewportHeight

`number`

#### Returns

`void`
