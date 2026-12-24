# Class: SnippetSession

Defined in: common/editOperations/SnippetSession.ts:154

Interactive snippet tabstop session for `@monostudio/editor`.
Inserts expanded text in one undo step, tracks live offsets across edits,
and navigates tabstops via `Tab` / `Shift+Tab` / `Escape`.

## Constructors

### Constructor

> **new SnippetSession**(`onUpdate?`): `SnippetSession`

Defined in: common/editOperations/SnippetSession.ts:163

#### Parameters

##### onUpdate?

() => `void`

#### Returns

`SnippetSession`

## Methods

### cancel()

> **cancel**(): `void`

Defined in: common/editOperations/SnippetSession.ts:322

#### Returns

`void`

***

### getActiveIndex()

> **getActiveIndex**(): `number`

Defined in: common/editOperations/SnippetSession.ts:171

#### Returns

`number`

***

### handleKey()

> **handleKey**(`e`): `boolean`

Defined in: common/editOperations/SnippetSession.ts:309

#### Parameters

##### e

###### altKey?

`boolean`

###### ctrlKey?

`boolean`

###### key

`string`

###### metaKey?

`boolean`

###### shiftKey?

`boolean`

#### Returns

`boolean`

***

### insert()

> **insert**(`model`, `selection`, `replaceStart`, `replaceEnd`, `template`, `lineIndent?`): `void`

Defined in: common/editOperations/SnippetSession.ts:180

Expand `template` into `[replaceStart, replaceEnd)` in `model`, indenting multi-line
snippet lines to match the insertion line's leading whitespace.

#### Parameters

##### model

[`TextModel`](TextModel.md)

##### selection

`SelectionState`

##### replaceStart

`number`

##### replaceEnd

`number`

##### template

`string`

##### lineIndent?

`string` = `''`

#### Returns

`void`

***

### isActive()

> **isActive**(): `boolean`

Defined in: common/editOperations/SnippetSession.ts:167

#### Returns

`boolean`

***

### next()

> **next**(): `boolean`

Defined in: common/editOperations/SnippetSession.ts:285

#### Returns

`boolean`

***

### prev()

> **prev**(): `boolean`

Defined in: common/editOperations/SnippetSession.ts:300

#### Returns

`boolean`

***

### syncAfterEdit()

> **syncAfterEdit**(): `void`

Defined in: common/editOperations/SnippetSession.ts:248

Called right after the user types/deletes inside the active tabstop so subsequent stop offsets stay aligned.

#### Returns

`void`
