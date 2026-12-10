# Interface: GhostTextItem

Defined in: common/languages/providers/extendedTypes.ts:64

Direct imperative ghost-text descriptor placeable at any line & any column
(e.g. Copilot/Codex multi-hunk previews, inline streaming suggestions, custom plugins).

## Extended by

- [`NormalizedGhostText`](NormalizedGhostText.md)

## Properties

### autoClearOnEdit?

> `readonly` `optional` **autoClearOnEdit?**: `boolean`

Defined in: common/languages/providers/extendedTypes.ts:76

If false, ghost text persists across unrelated edits (remapping line numbers). Default true.

***

### column

> `readonly` **column**: `number`

Defined in: common/languages/providers/extendedTypes.ts:68

***

### command?

> `readonly` `optional` **command?**: `CodeActionCommand`

Defined in: common/languages/providers/extendedTypes.ts:72

***

### filterText?

> `readonly` `optional` **filterText?**: `string`

Defined in: common/languages/providers/extendedTypes.ts:71

***

### id?

> `readonly` `optional` **id?**: `string`

Defined in: common/languages/providers/extendedTypes.ts:65

***

### italic?

> `readonly` `optional` **italic?**: `boolean`

Defined in: common/languages/providers/extendedTypes.ts:78

Render in italic style (overrides editor option).

***

### kind?

> `readonly` `optional` **kind?**: [`GhostTextKind`](../type-aliases/GhostTextKind.md)

Defined in: common/languages/providers/extendedTypes.ts:73

***

### lineNumber

> `readonly` **lineNumber**: `number`

Defined in: common/languages/providers/extendedTypes.ts:67

***

### owner?

> `readonly` `optional` **owner?**: `string`

Defined in: common/languages/providers/extendedTypes.ts:66

***

### priority?

> `readonly` `optional` **priority?**: `number`

Defined in: common/languages/providers/extendedTypes.ts:74

***

### range?

> `readonly` `optional` **range?**: `IRange`

Defined in: common/languages/providers/extendedTypes.ts:70

***

### text

> `readonly` **text**: `string`

Defined in: common/languages/providers/extendedTypes.ts:69
