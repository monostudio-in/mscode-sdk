# Interface: MonoRegisteredCommand

Defined in: platform/commands/types.ts:30

## Extends

- [`MonoCommand`](MonoCommand.md)

## Properties

### category?

> `optional` **category?**: `string`

Defined in: platform/commands/types.ts:14

#### Inherited from

[`MonoCommand`](MonoCommand.md).[`category`](MonoCommand.md#category)

***

### handler

> **handler**: [`MonoCommandHandler`](../type-aliases/MonoCommandHandler.md)

Defined in: platform/commands/types.ts:31

***

### icon?

> `optional` **icon?**: `string`

Defined in: platform/commands/types.ts:15

#### Inherited from

[`MonoCommand`](MonoCommand.md).[`icon`](MonoCommand.md#icon)

***

### id

> **id**: `string`

Defined in: platform/commands/types.ts:11

#### Inherited from

[`MonoCommand`](MonoCommand.md).[`id`](MonoCommand.md#id)

***

### order?

> `optional` **order?**: `number`

Defined in: platform/commands/types.ts:25

Sort within category (lower first)

#### Inherited from

[`MonoCommand`](MonoCommand.md).[`order`](MonoCommand.md#order)

***

### paletteHide?

> `optional` **paletteHide?**: `boolean`

Defined in: platform/commands/types.ts:23

Hide from command palette even if title set

#### Inherited from

[`MonoCommand`](MonoCommand.md).[`paletteHide`](MonoCommand.md#palettehide)

***

### precondition?

> `optional` **precondition?**: `string` \| (() => `boolean`)

Defined in: platform/commands/types.ts:21

When-clause (Monaco-like):
- string: "editorTextFocus && !editorReadonly"
- fn: () => boolean

#### Inherited from

[`MonoCommand`](MonoCommand.md).[`precondition`](MonoCommand.md#precondition)

***

### title?

> `optional` **title?**: `string`

Defined in: platform/commands/types.ts:13

Palette / menu label. If omitted, command is hidden from palette.

#### Inherited from

[`MonoCommand`](MonoCommand.md).[`title`](MonoCommand.md#title)
