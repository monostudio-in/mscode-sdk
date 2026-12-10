# Interface: MonoPaletteProvideContext

Defined in: platform/commands/types.ts:77

## Properties

### executeCommand

> **executeCommand**: (`id`, ...`args`) => `Promise`\<`unknown`\>

Defined in: platform/commands/types.ts:78

#### Parameters

##### id

`string`

##### args

...`unknown`[]

#### Returns

`Promise`\<`unknown`\>

***

### getContext

> **getContext**: (`key`) => `MonoContextKeyValue`

Defined in: platform/commands/types.ts:80

#### Parameters

##### key

`string`

#### Returns

`MonoContextKeyValue`

***

### listCommands

> **listCommands**: () => [`MonoPaletteCommandItem`](MonoPaletteCommandItem.md)[]

Defined in: platform/commands/types.ts:79

#### Returns

[`MonoPaletteCommandItem`](MonoPaletteCommandItem.md)[]
