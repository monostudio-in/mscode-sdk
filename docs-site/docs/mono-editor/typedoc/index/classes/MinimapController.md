# Class: MinimapController

Defined in: browser/view/viewParts/MinimapController.ts:42

High-DPI Canvas Minimap with token-colored code preview, selection & match markers,
and focus-safe click/drag viewport slider scrolling.

## Constructors

### Constructor

> **new MinimapController**(`host`, `model`, `selection`, `view`, `tokenization`, `getTheme`, `getDecorations`, `options?`, `onScroll?`): `MinimapController`

Defined in: browser/view/viewParts/MinimapController.ts:66

#### Parameters

##### host

`HTMLElement`

##### model

[`TextModel`](TextModel.md)

##### selection

`SelectionState`

##### view

`ViewController`

##### tokenization

`TokenizationSupport`

##### getTheme

() => [`MonoEditorTheme`](../interfaces/MonoEditorTheme.md)

##### getDecorations

() => [`MinimapDecorations`](../interfaces/MinimapDecorations.md)

##### options?

[`MonoMinimapOptions`](../interfaces/MonoMinimapOptions.md)

##### onScroll?

() => `void`

#### Returns

`MinimapController`

## Methods

### applyTheme()

> **applyTheme**(`theme`): `void`

Defined in: browser/view/viewParts/MinimapController.ts:118

#### Parameters

##### theme

[`ResolvedWidgetTheme`](../interfaces/ResolvedWidgetTheme.md)

#### Returns

`void`

***

### dispose()

> **dispose**(): `void`

Defined in: browser/view/viewParts/MinimapController.ts:302

#### Returns

`void`

***

### getOptions()

> **getOptions**(): `Required`\<[`MonoMinimapOptions`](../interfaces/MonoMinimapOptions.md)\>

Defined in: browser/view/viewParts/MinimapController.ts:96

#### Returns

`Required`\<[`MonoMinimapOptions`](../interfaces/MonoMinimapOptions.md)\>

***

### getWidth()

> **getWidth**(): `number`

Defined in: browser/view/viewParts/MinimapController.ts:90

#### Returns

`number`

***

### paint()

> **paint**(): `void`

Defined in: browser/view/viewParts/MinimapController.ts:151

#### Returns

`void`

***

### setModel()

> **setModel**(`model`): `void`

Defined in: browser/view/viewParts/MinimapController.ts:113

#### Parameters

##### model

[`TextModel`](TextModel.md)

#### Returns

`void`

***

### setOptions()

> **setOptions**(`options`): `void`

Defined in: browser/view/viewParts/MinimapController.ts:100

#### Parameters

##### options

`Partial`\<[`MonoMinimapOptions`](../interfaces/MonoMinimapOptions.md)\>

#### Returns

`void`

***

### syncLayout()

> **syncLayout**(): `void`

Defined in: browser/view/viewParts/MinimapController.ts:129

#### Returns

`void`
