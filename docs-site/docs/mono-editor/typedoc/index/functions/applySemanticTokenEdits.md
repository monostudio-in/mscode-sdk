# Function: applySemanticTokenEdits()

> **applySemanticTokenEdits**(`previous`, `edits`): `Uint32Array`

Defined in: common/languages/semanticTokens.ts:77

Applies LSP `SemanticTokensEdits` deltas to a previous encoded Uint32Array buffer.

## Parameters

### previous

`Uint32Array`\<`ArrayBufferLike`\> \| readonly `number`[]

### edits

readonly [`SemanticTokensEdit`](../interfaces/SemanticTokensEdit.md)[]

## Returns

`Uint32Array`
