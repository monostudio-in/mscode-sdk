# Interface: NormalizedGhostText

Defined in: common/virtualText/ghostTextTypes.ts:11

Direct imperative ghost-text descriptor placeable at any line & any column
(e.g. Copilot/Codex multi-hunk previews, inline streaming suggestions, custom plugins).

## Extends

- [`GhostTextItem`](GhostTextItem.md)

## Properties

### autoClearOnEdit

> `readonly` **autoClearOnEdit**: `boolean`

Defined in: common/virtualText/ghostTextTypes.ts:18

If false, ghost text persists across unrelated edits (remapping line numbers). Default true.

#### Overrides

[`GhostTextItem`](GhostTextItem.md).[`autoClearOnEdit`](GhostTextItem.md#autoclearonedit)

***

### column

> `readonly` **column**: `number`

Defined in: common/languages/providers/extendedTypes.ts:68

#### Inherited from

[`GhostTextItem`](GhostTextItem.md).[`column`](GhostTextItem.md#column)

***

### command?

> `readonly` `optional` **command?**: `CodeActionCommand`

Defined in: common/languages/providers/extendedTypes.ts:72

#### Inherited from

[`GhostTextItem`](GhostTextItem.md).[`command`](GhostTextItem.md#command)

***

### extraLines

> `readonly` **extraLines**: readonly `string`[]

Defined in: common/virtualText/ghostTextTypes.ts:15

***

### filterText?

> `readonly` `optional` **filterText?**: `string`

Defined in: common/languages/providers/extendedTypes.ts:71

#### Inherited from

[`GhostTextItem`](GhostTextItem.md).[`filterText`](GhostTextItem.md#filtertext)

***

### firstLine

> `readonly` **firstLine**: `string`

Defined in: common/virtualText/ghostTextTypes.ts:14

***

### id

> `readonly` **id**: `string`

Defined in: common/virtualText/ghostTextTypes.ts:12

#### Overrides

[`GhostTextItem`](GhostTextItem.md).[`id`](GhostTextItem.md#id)

***

### italic?

> `readonly` `optional` **italic?**: `boolean`

Defined in: common/languages/providers/extendedTypes.ts:78

Render in italic style (overrides editor option).

#### Inherited from

[`GhostTextItem`](GhostTextItem.md).[`italic`](GhostTextItem.md#italic)

***

### kind

> `readonly` **kind**: [`GhostTextKind`](../type-aliases/GhostTextKind.md)

Defined in: common/virtualText/ghostTextTypes.ts:16

#### Overrides

[`GhostTextItem`](GhostTextItem.md).[`kind`](GhostTextItem.md#kind)

***

### lineNumber

> `readonly` **lineNumber**: `number`

Defined in: common/languages/providers/extendedTypes.ts:67

#### Inherited from

[`GhostTextItem`](GhostTextItem.md).[`lineNumber`](GhostTextItem.md#linenumber)

***

### owner

> `readonly` **owner**: `string`

Defined in: common/virtualText/ghostTextTypes.ts:13

#### Overrides

[`GhostTextItem`](GhostTextItem.md).[`owner`](GhostTextItem.md#owner)

***

### priority

> `readonly` **priority**: `number`

Defined in: common/virtualText/ghostTextTypes.ts:17

#### Overrides

[`GhostTextItem`](GhostTextItem.md).[`priority`](GhostTextItem.md#priority)

***

### range?

> `readonly` `optional` **range?**: `IRange`

Defined in: common/languages/providers/extendedTypes.ts:70

#### Inherited from

[`GhostTextItem`](GhostTextItem.md).[`range`](GhostTextItem.md#range)

***

### text

> `readonly` **text**: `string`

Defined in: common/languages/providers/extendedTypes.ts:69

#### Inherited from

[`GhostTextItem`](GhostTextItem.md).[`text`](GhostTextItem.md#text)
