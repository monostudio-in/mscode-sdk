# Class: ColorPickerWidget

Defined in: contrib/colorPicker/ColorPickerWidget.ts:33

Exact Monaco-style Interactive Color Picker Popover:
- Clickable colored header bar that displays formatted value & cycles Hex / RGB / HSL
- 2D Saturation / Value field with smooth pointer reticle
- Vertical Hue rainbow slider
- Vertical Alpha / Opacity slider over checkerboard backdrop
- Focus-safe (`data-mono-focusable="true"`) & live theme synchronized

## Constructors

### Constructor

> **new ColorPickerWidget**(`host`): `ColorPickerWidget`

Defined in: contrib/colorPicker/ColorPickerWidget.ts:51

#### Parameters

##### host

`HTMLElement`

#### Returns

`ColorPickerWidget`

## Methods

### applyTheme()

> **applyTheme**(`theme`): `void`

Defined in: contrib/colorPicker/ColorPickerWidget.ts:55

#### Parameters

##### theme

[`ResolvedWidgetTheme`](../interfaces/ResolvedWidgetTheme.md)

#### Returns

`void`

***

### close()

> **close**(`notify?`): `void`

Defined in: contrib/colorPicker/ColorPickerWidget.ts:334

#### Parameters

##### notify?

`boolean` = `true`

#### Returns

`void`

***

### dispose()

> **dispose**(): `void`

Defined in: contrib/colorPicker/ColorPickerWidget.ts:357

#### Returns

`void`

***

### isOpen()

> **isOpen**(): `boolean`

Defined in: contrib/colorPicker/ColorPickerWidget.ts:64

#### Returns

`boolean`

***

### open()

> **open**(`match`, `anchor`, `handlers`): `void`

Defined in: contrib/colorPicker/ColorPickerWidget.ts:68

#### Parameters

##### match

[`ColorMatch`](../interfaces/ColorMatch.md)

##### anchor

###### top

`number`

###### x

`number`

###### y

`number`

##### handlers

[`ColorPickerHandlers`](../interfaces/ColorPickerHandlers.md)

#### Returns

`void`
