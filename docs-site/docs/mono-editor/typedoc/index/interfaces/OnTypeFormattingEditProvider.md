# Interface: OnTypeFormattingEditProvider

Defined in: common/languages/providers/extendedTypes.ts:284

## Properties

### autoFormatTriggerCharacters

> `readonly` **autoFormatTriggerCharacters**: readonly `string`[]

Defined in: common/languages/providers/extendedTypes.ts:288

***

### displayName?

> `optional` **displayName?**: `string`

Defined in: common/languages/providers/extendedTypes.ts:287

***

### extensionId?

> `optional` **extensionId?**: `string`

Defined in: common/languages/providers/extendedTypes.ts:286

***

### id?

> `optional` **id?**: `string`

Defined in: common/languages/providers/extendedTypes.ts:285

## Methods

### provideOnTypeFormattingEdits()

> **provideOnTypeFormattingEdits**(`model`, `position`, `ch`, `options`, `token?`): [`TextEdit`](TextEdit.md)[] \| `Promise`\<[`TextEdit`](TextEdit.md)[]\>

Defined in: common/languages/providers/extendedTypes.ts:289

#### Parameters

##### model

`ModelLike`

##### position

[`IPosition`](IPosition.md)

##### ch

`string`

##### options

[`FormattingOptions`](FormattingOptions.md)

##### token?

`CancellationToken`

#### Returns

[`TextEdit`](TextEdit.md)[] \| `Promise`\<[`TextEdit`](TextEdit.md)[]\>
