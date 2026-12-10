# productIcon

## Functions

### getActiveThemeId()

> **getActiveThemeId**(): `string`

Defined in: modules/themes/themes.d.ts:380

#### Returns

`string`

***

### getAll()

> **getAll**(): [`ProductIconThemeDefinition`](../index.md#producticonthemedefinition)[]

Defined in: modules/themes/themes.d.ts:382

#### Returns

[`ProductIconThemeDefinition`](../index.md#producticonthemedefinition)[]

***

### getIcon()

> **getIcon**(`name`): [`ResolvedIcon`](../../../index.md#resolvedicon) \| `null`

Defined in: modules/themes/themes.d.ts:383

#### Parameters

##### name

`string`

#### Returns

[`ResolvedIcon`](../../../index.md#resolvedicon) \| `null`

***

### onDidChangeProductIconTheme()

> **onDidChangeProductIconTheme**(`callback`): [`Disposable`](../../../index.md#disposable)

Defined in: modules/themes/themes.d.ts:384

#### Parameters

##### callback

(`themeId`) => `void`

#### Returns

[`Disposable`](../../../index.md#disposable)

***

### register()

> **register**(`def`): [`Disposable`](../../../index.md#disposable)

Defined in: modules/themes/themes.d.ts:378

#### Parameters

##### def

[`ProductIconThemeDefinition`](../index.md#producticonthemedefinition)

#### Returns

[`Disposable`](../../../index.md#disposable)

***

### registerFromJson()

> **registerFromJson**(`json`): [`Disposable`](../../../index.md#disposable)

Defined in: modules/themes/themes.d.ts:379

#### Parameters

##### json

`string` \| `object`

#### Returns

[`Disposable`](../../../index.md#disposable)

***

### setTheme()

> **setTheme**(`id`): `void`

Defined in: modules/themes/themes.d.ts:381

#### Parameters

##### id

`string`

#### Returns

`void`
