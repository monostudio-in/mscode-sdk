# Function: decodeSemanticTokens()

> **decodeSemanticTokens**(`data`, `legend`): `Map`\<`number`, [`SemanticTokenSpan`](../interfaces/SemanticTokenSpan.md)[]\>

Defined in: common/languages/semanticTokens.ts:98

Decodes standard LSP 5-integer relative semantic tokens
(`[deltaLine, deltaStartChar, length, tokenTypeIdx, tokenModifiersBitmask]`)
into a sparse per-1-based-line map of sorted `SemanticTokenSpan[]`.

## Parameters

### data

`Uint32Array`\<`ArrayBufferLike`\> \| readonly `number`[]

### legend

[`SemanticTokensLegend`](../interfaces/SemanticTokensLegend.md)

## Returns

`Map`\<`number`, [`SemanticTokenSpan`](../interfaces/SemanticTokenSpan.md)[]\>
