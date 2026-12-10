# Interface: ColorPickerHandlers

Defined in: contrib/colorPicker/ColorPickerWidget.ts:6

## Properties

### onClose?

> `optional` **onClose?**: () => `void`

Defined in: contrib/colorPicker/ColorPickerWidget.ts:10

Called when the picker closes (seal undo transaction).

#### Returns

`void`

***

### onColorChange

> **onColorChange**: (`newText`, `rgba`, `format`) => `void`

Defined in: contrib/colorPicker/ColorPickerWidget.ts:8

Called live whenever HSV/Alpha or format changes.

#### Parameters

##### newText

`string`

##### rgba

[`RgbaColor`](RgbaColor.md)

##### format

`"hex"` \| `"rgb"` \| `"hsl"`

#### Returns

`void`
