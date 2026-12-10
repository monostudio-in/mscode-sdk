# Class: PaletteService

Defined in: platform/palette/PaletteService.ts:16

Engine-side quick-access registry (Monaco QuickAccessController idea).
UI in app calls resolve(query) and renders items.

Built-in: prefix ">" → list/run commands from CommandService.
App adds ":", "@", "/" providers without touching mono-editor core.

## Constructors

### Constructor

> **new PaletteService**(`commands`): `PaletteService`

Defined in: platform/palette/PaletteService.ts:20

#### Parameters

##### commands

[`CommandService`](CommandService.md)

#### Returns

`PaletteService`

## Methods

### listProviders()

> **listProviders**(): `object`[]

Defined in: platform/palette/PaletteService.ts:57

#### Returns

`object`[]

***

### registerProvider()

> **registerProvider**(`provider`): `MonoDisposable`

Defined in: platform/palette/PaletteService.ts:45

#### Parameters

##### provider

[`MonoPaletteProvider`](../interfaces/MonoPaletteProvider.md)

#### Returns

`MonoDisposable`

***

### resolve()

> **resolve**(`query`): `Promise`\<\{ `filter`: `string`; `items`: [`MonoPaletteItem`](../interfaces/MonoPaletteItem.md)[]; `prefix`: `string`; `providerId`: `string`; \}\>

Defined in: platform/palette/PaletteService.ts:69

Parse query → provider + filter, return items.
"" with no match → help-style list of prefixes (if help provider registered).

#### Parameters

##### query

`string`

#### Returns

`Promise`\<\{ `filter`: `string`; `items`: [`MonoPaletteItem`](../interfaces/MonoPaletteItem.md)[]; `prefix`: `string`; `providerId`: `string`; \}\>
