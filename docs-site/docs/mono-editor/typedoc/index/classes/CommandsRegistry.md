# Class: CommandsRegistry

Defined in: platform/commands/CommandsRegistry.ts:13

Global + per-editor command registry (Monaco CommandsRegistry style).
Palette UI reads listCommands(); does not render.

## Constructors

### Constructor

> **new CommandsRegistry**(`context`): `CommandsRegistry`

Defined in: platform/commands/CommandsRegistry.ts:19

#### Parameters

##### context

[`ContextKeyService`](ContextKeyService.md)

#### Returns

`CommandsRegistry`

## Methods

### executeCommand()

> **executeCommand**(`id`, ...`args`): `Promise`\<`unknown`\>

Defined in: platform/commands/CommandsRegistry.ts:62

#### Parameters

##### id

`string`

##### args

...`unknown`[]

#### Returns

`Promise`\<`unknown`\>

***

### getCommand()

> **getCommand**(`id`): [`MonoRegisteredCommand`](../interfaces/MonoRegisteredCommand.md)

Defined in: platform/commands/CommandsRegistry.ts:58

#### Parameters

##### id

`string`

#### Returns

[`MonoRegisteredCommand`](../interfaces/MonoRegisteredCommand.md)

***

### getCommands()

> **getCommands**(): [`MonoRegisteredCommand`](../interfaces/MonoRegisteredCommand.md)[]

Defined in: platform/commands/CommandsRegistry.ts:76

All registered (debug / keybinding editor).

#### Returns

[`MonoRegisteredCommand`](../interfaces/MonoRegisteredCommand.md)[]

***

### getCommandsForPalette()

> **getCommandsForPalette**(`filter?`): [`MonoPaletteCommandItem`](../interfaces/MonoPaletteCommandItem.md)[]

Defined in: platform/commands/CommandsRegistry.ts:84

Palette-ready list (title required, not paletteHide).
`enabled` reflects precondition at call time.

#### Parameters

##### filter?

`string` = `''`

#### Returns

[`MonoPaletteCommandItem`](../interfaces/MonoPaletteCommandItem.md)[]

***

### hasCommand()

> **hasCommand**(`id`): `boolean`

Defined in: platform/commands/CommandsRegistry.ts:54

#### Parameters

##### id

`string`

#### Returns

`boolean`

***

### registerCommand()

> **registerCommand**(`id`, `handler`, `meta?`): `MonoDisposable`

Defined in: platform/commands/CommandsRegistry.ts:27

#### Parameters

##### id

`string`

##### handler

[`MonoCommandHandler`](../type-aliases/MonoCommandHandler.md)

##### meta?

`Omit`\<[`MonoRegisteredCommand`](../interfaces/MonoRegisteredCommand.md), `"id"` \| `"handler"`\>

#### Returns

`MonoDisposable`

***

### setShortcutResolver()

> **setShortcutResolver**(`fn`): `void`

Defined in: platform/commands/CommandsRegistry.ts:23

#### Parameters

##### fn

(`commandId`) => `string`

#### Returns

`void`

***

### unregisterCommand()

> **unregisterCommand**(`id`): `void`

Defined in: platform/commands/CommandsRegistry.ts:50

#### Parameters

##### id

`string`

#### Returns

`void`
