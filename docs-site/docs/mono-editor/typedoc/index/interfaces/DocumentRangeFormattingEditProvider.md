# Interface: DocumentRangeFormattingEditProvider

Defined in: common/languages/providers/types.ts:269

## Properties

### displayName?

> `optional` **displayName?**: `string`

Defined in: common/languages/providers/types.ts:272

***

### extensionId?

> `optional` **extensionId?**: `string`

Defined in: common/languages/providers/types.ts:271

***

### id?

> `optional` **id?**: `string`

Defined in: common/languages/providers/types.ts:270

## Methods

### provideDocumentRangeFormattingEdits()

> **provideDocumentRangeFormattingEdits**(`model`, `range`, `options`, `token?`): [`TextEdit`](TextEdit.md)[] \| `Promise`\<[`TextEdit`](TextEdit.md)[]\>

Defined in: common/languages/providers/types.ts:273

#### Parameters

##### model

`ModelLike`

##### range

`IRange`

##### options

[`FormattingOptions`](FormattingOptions.md)

##### token?

`CancellationToken`

#### Returns

[`TextEdit`](TextEdit.md)[] \| `Promise`\<[`TextEdit`](TextEdit.md)[]\>
