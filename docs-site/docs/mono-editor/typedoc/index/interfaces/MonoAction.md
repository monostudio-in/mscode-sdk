# Interface: MonoAction

Defined in: platform/commands/types.ts:38

Monaco `editor.addAction` equivalent — one shot:
command + optional keybinding + palette metadata.

## Extends

- [`MonoCommand`](MonoCommand.md)

## Properties

### category?

> `optional` **category?**: `string`

Defined in: platform/commands/types.ts:14

#### Inherited from

[`MonoCommand`](MonoCommand.md).[`category`](MonoCommand.md#category)

***

### contextMenuGroupId?

> `optional` **contextMenuGroupId?**: `string`

Defined in: platform/commands/types.ts:48

Monaco context menu group (e.g. 'navigation', '1_modification'). Auto-registers into MenuId.EditorContext.

***

### contextMenuOrder?

> `optional` **contextMenuOrder?**: `number`

Defined in: platform/commands/types.ts:50

Sort order inside contextMenuGroupId.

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

### keybinding?

> `optional` **keybinding?**: `string`

Defined in: platform/commands/types.ts:42

Primary chord e.g. "ctrl+shift+f"

***

### keybindings?

> `optional` **keybindings?**: `string`[]

Defined in: platform/commands/types.ts:44

Extra chords

***

### keybindingWhen?

> `optional` **keybindingWhen?**: `string` \| (() => `boolean`)

Defined in: platform/commands/types.ts:46

Keybinding when-clause (defaults to precondition)

***

### label?

> `optional` **label?**: `string`

Defined in: platform/commands/types.ts:40

Monaco alias for `title`.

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

### run

> **run**: [`MonoCommandHandler`](../type-aliases/MonoCommandHandler.md)

Defined in: platform/commands/types.ts:52

***

### title?

> `optional` **title?**: `string`

Defined in: platform/commands/types.ts:13

Palette / menu label. If omitted, command is hidden from palette.

#### Inherited from

[`MonoCommand`](MonoCommand.md).[`title`](MonoCommand.md#title)

***

### weight?

> `optional` **weight?**: `number`

Defined in: platform/commands/types.ts:51
