# Interface: IModelContentChangedEvent

Defined in: common/core/types.ts:51

Granular model content change event (Monaco `IModelContentChangedEvent` compatible).

## Properties

### changes

> `readonly` **changes**: readonly [`IModelContentChange`](IModelContentChange.md)[]

Defined in: common/core/types.ts:52

***

### eol

> `readonly` **eol**: "\\n" \| "\\r\\n"

Defined in: common/core/types.ts:53

***

### isFlush

> `readonly` **isFlush**: `boolean`

Defined in: common/core/types.ts:57

***

### isRedoing

> `readonly` **isRedoing**: `boolean`

Defined in: common/core/types.ts:56

***

### isUndoing

> `readonly` **isUndoing**: `boolean`

Defined in: common/core/types.ts:55

***

### value

> `readonly` **value**: `string`

Defined in: common/core/types.ts:59

Back-compat lazy document value getter.

***

### versionId

> `readonly` **versionId**: `number`

Defined in: common/core/types.ts:54
