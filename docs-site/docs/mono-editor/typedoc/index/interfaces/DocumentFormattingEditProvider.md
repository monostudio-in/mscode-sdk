# Interface: DocumentFormattingEditProvider

Defined in: common/languages/providers/types.ts:258

## Properties

### displayName?

> `optional` **displayName?**: `string`

Defined in: common/languages/providers/types.ts:261

***

### extensionId?

> `optional` **extensionId?**: `string`

Defined in: common/languages/providers/types.ts:260

***

### id?

> `optional` **id?**: `string`

Defined in: common/languages/providers/types.ts:259

## Methods

### provideDocumentFormattingEdits()

> **provideDocumentFormattingEdits**(`model`, `options`, `token?`): [`TextEdit`](TextEdit.md)[] \| `Promise`\<[`TextEdit`](TextEdit.md)[]\>

Defined in: common/languages/providers/types.ts:262

#### Parameters

##### model

`ModelLike`

##### options

[`FormattingOptions`](FormattingOptions.md)

##### token?

`CancellationToken`

#### Returns

[`TextEdit`](TextEdit.md)[] \| `Promise`\<[`TextEdit`](TextEdit.md)[]\>
