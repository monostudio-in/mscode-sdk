# Interface: MonoPaletteProvider

Defined in: platform/commands/types.ts:66

## Properties

### id

> **id**: `string`

Defined in: platform/commands/types.ts:69

***

### label

> **label**: `string`

Defined in: platform/commands/types.ts:70

***

### prefix

> **prefix**: `string`

Defined in: platform/commands/types.ts:68

"" | ">" | ":" | "@" | "/" | custom

***

### provideItems

> **provideItems**: (`filter`, `ctx`) => [`MonoPaletteItem`](MonoPaletteItem.md)[] \| `Promise`\<[`MonoPaletteItem`](MonoPaletteItem.md)[]\>

Defined in: platform/commands/types.ts:72

Return items for current filter (text after prefix).

#### Parameters

##### filter

`string`

##### ctx

[`MonoPaletteProvideContext`](MonoPaletteProvideContext.md)

#### Returns

[`MonoPaletteItem`](MonoPaletteItem.md)[] \| `Promise`\<[`MonoPaletteItem`](MonoPaletteItem.md)[]\>
