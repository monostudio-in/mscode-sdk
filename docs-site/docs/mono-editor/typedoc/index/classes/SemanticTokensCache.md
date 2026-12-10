# Class: SemanticTokensCache

Defined in: common/languages/semanticTokens.ts:152

Sparse per-line semantic token overlay cache supporting full documents,
incremental LSP delta edits, and viewport range patches.

## Constructors

### Constructor

> **new SemanticTokensCache**(): `SemanticTokensCache`

#### Returns

`SemanticTokensCache`

## Methods

### applyEdits()

> **applyEdits**(`edits`, `legend`, `resultId?`): `void`

Defined in: common/languages/semanticTokens.ts:172

#### Parameters

##### edits

readonly [`SemanticTokensEdit`](../interfaces/SemanticTokensEdit.md)[]

##### legend

[`SemanticTokensLegend`](../interfaces/SemanticTokensLegend.md)

##### resultId?

`string`

#### Returns

`void`

***

### applyModelChange()

> **applyModelChange**(`change?`): `void`

Defined in: common/languages/semanticTokens.ts:206

#### Parameters

##### change?

###### full?

`boolean`

###### newLineCount

`number`

###### oldLineCount

`number`

###### startLine

`number`

#### Returns

`void`

***

### clear()

> **clear**(): `void`

Defined in: common/languages/semanticTokens.ts:234

#### Returns

`void`

***

### getLineSpans()

> **getLineSpans**(`lineNumber`): readonly [`SemanticTokenSpan`](../interfaces/SemanticTokenSpan.md)[]

Defined in: common/languages/semanticTokens.ts:197

#### Parameters

##### lineNumber

`number`

#### Returns

readonly [`SemanticTokenSpan`](../interfaces/SemanticTokenSpan.md)[]

***

### getResultId()

> **getResultId**(): `string`

Defined in: common/languages/semanticTokens.ts:158

#### Returns

`string`

***

### setFull()

> **setFull**(`data`, `legend`, `resultId?`): `void`

Defined in: common/languages/semanticTokens.ts:162

#### Parameters

##### data

`Uint32Array`\<`ArrayBufferLike`\> \| readonly `number`[]

##### legend

[`SemanticTokensLegend`](../interfaces/SemanticTokensLegend.md)

##### resultId?

`string`

#### Returns

`void`

***

### setRange()

> **setRange**(`startLine`, `endLine`, `data`, `legend`): `void`

Defined in: common/languages/semanticTokens.ts:182

#### Parameters

##### startLine

`number`

##### endLine

`number`

##### data

`Uint32Array`\<`ArrayBufferLike`\> \| readonly `number`[]

##### legend

[`SemanticTokensLegend`](../interfaces/SemanticTokensLegend.md)

#### Returns

`void`
