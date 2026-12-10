# Interface: MonoCommand

Defined in: platform/commands/types.ts:10

## Extended by

- [`MonoAction`](MonoAction.md)
- [`MonoRegisteredCommand`](MonoRegisteredCommand.md)

## Properties

### category?

> `optional` **category?**: `string`

Defined in: platform/commands/types.ts:14

***

### icon?

> `optional` **icon?**: `string`

Defined in: platform/commands/types.ts:15

***

### id

> **id**: `string`

Defined in: platform/commands/types.ts:11

***

### order?

> `optional` **order?**: `number`

Defined in: platform/commands/types.ts:25

Sort within category (lower first)

***

### paletteHide?

> `optional` **paletteHide?**: `boolean`

Defined in: platform/commands/types.ts:23

Hide from command palette even if title set

***

### precondition?

> `optional` **precondition?**: `string` \| (() => `boolean`)

Defined in: platform/commands/types.ts:21

When-clause (Monaco-like):
- string: "editorTextFocus && !editorReadonly"
- fn: () => boolean

***

### title?

> `optional` **title?**: `string`

Defined in: platform/commands/types.ts:13

Palette / menu label. If omitted, command is hidden from palette.
