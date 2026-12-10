# Interface: CodeLensProvider

Defined in: common/languages/providers/extendedTypes.ts:389

## Properties

### onDidChange?

> `optional` **onDidChange?**: (`listener`) => `object`

Defined in: common/languages/providers/extendedTypes.ts:390

#### Parameters

##### listener

() => `void`

#### Returns

`object`

##### dispose()

> **dispose**(): `void`

###### Returns

`void`

***

### onDidChangeCodeLenses?

> `optional` **onDidChangeCodeLenses?**: (`listener`) => `object`

Defined in: common/languages/providers/extendedTypes.ts:391

#### Parameters

##### listener

() => `void`

#### Returns

`object`

##### dispose()

> **dispose**(): `void`

###### Returns

`void`

## Methods

### provideCodeLenses()

> **provideCodeLenses**(`model`, `token?`): [`CodeLensList`](CodeLensList.md) \| [`CodeLens`](CodeLens.md)[] \| `Promise`\<[`CodeLensList`](CodeLensList.md) \| [`CodeLens`](CodeLens.md)[]\>

Defined in: common/languages/providers/extendedTypes.ts:392

#### Parameters

##### model

`ModelLike`

##### token?

`CancellationToken`

#### Returns

[`CodeLensList`](CodeLensList.md) \| [`CodeLens`](CodeLens.md)[] \| `Promise`\<[`CodeLensList`](CodeLensList.md) \| [`CodeLens`](CodeLens.md)[]\>

***

### resolveCodeLens()?

> `optional` **resolveCodeLens**(`model`, `codeLens`, `token?`): [`CodeLens`](CodeLens.md) \| `Promise`\<[`CodeLens`](CodeLens.md)\>

Defined in: common/languages/providers/extendedTypes.ts:396

#### Parameters

##### model

`ModelLike`

##### codeLens

[`CodeLens`](CodeLens.md)

##### token?

`CancellationToken`

#### Returns

[`CodeLens`](CodeLens.md) \| `Promise`\<[`CodeLens`](CodeLens.md)\>
