# Class: CommandService

Defined in: platform/commands/CommandService.ts:16

Per-editor command hub — Monaco editor.addAction / executeCommand surface.

## Constructors

### Constructor

> **new CommandService**(`keybindings`): `CommandService`

Defined in: platform/commands/CommandService.ts:22

#### Parameters

##### keybindings

[`KeybindingService`](KeybindingService.md)

#### Returns

`CommandService`

## Properties

### context

> `readonly` **context**: [`ContextKeyService`](ContextKeyService.md)

Defined in: platform/commands/CommandService.ts:17

***

### registry

> `readonly` **registry**: [`CommandsRegistry`](CommandsRegistry.md)

Defined in: platform/commands/CommandService.ts:18

## Methods

### addAction()

> **addAction**(`action`): `MonoDisposable`

Defined in: platform/commands/CommandService.ts:50

Monaco `editor.addAction({ id, label, keybindings, precondition, contextMenuGroupId, contextMenuOrder, run })`

#### Parameters

##### action

[`MonoAction`](../interfaces/MonoAction.md)

#### Returns

`MonoDisposable`

***

### dispose()

> **dispose**(): `void`

Defined in: platform/commands/CommandService.ts:127

#### Returns

`void`

***

### executeCommand()

> **executeCommand**(`id`, ...`args`): `Promise`\<`unknown`\>

Defined in: platform/commands/CommandService.ts:107

#### Parameters

##### id

`string`

##### args

...`unknown`[]

#### Returns

`Promise`\<`unknown`\>

***

### getCommands()

> **getCommands**(): [`MonoRegisteredCommand`](../interfaces/MonoRegisteredCommand.md)[]

Defined in: platform/commands/CommandService.ts:115

#### Returns

[`MonoRegisteredCommand`](../interfaces/MonoRegisteredCommand.md)[]

***

### getCommandsForPalette()

> **getCommandsForPalette**(`filter?`): [`MonoPaletteCommandItem`](../interfaces/MonoPaletteCommandItem.md)[]

Defined in: platform/commands/CommandService.ts:111

#### Parameters

##### filter?

`string`

#### Returns

[`MonoPaletteCommandItem`](../interfaces/MonoPaletteCommandItem.md)[]

***

### getContext()

> **getContext**(`key`): `string` \| `number` \| `boolean`

Defined in: platform/commands/CommandService.ts:123

#### Parameters

##### key

`string`

#### Returns

`string` \| `number` \| `boolean`

***

### registerCommand()

> **registerCommand**(`id`, `handler`, `meta?`): `MonoDisposable`

Defined in: platform/commands/CommandService.ts:37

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

### setContext()

> **setContext**(`key`, `value`): `void`

Defined in: platform/commands/CommandService.ts:119

#### Parameters

##### key

`string`

##### value

`string` \| `number` \| `boolean`

#### Returns

`void`
