# Function: buildBracketNodes()

> **buildBracketNodes**(`model`, `rules`, `opts?`): [`StructureNodeDraft`](../interfaces/StructureNodeDraft.md)[]

Defined in: common/structure/engines/bracketsEngine.ts:18

S1: Token-aware brackets, comments, strings, imports, and `#region` folding engine.
Works for JS/TS, Java, C/C++, C#, Rust, Go, CSS/SCSS, JSON, PHP, etc.

## Parameters

### model

[`TextModel`](../classes/TextModel.md)

### rules

[`StructureLanguageRules`](../interfaces/StructureLanguageRules.md)

### opts?

#### getLineTokens?

[`LineTokensProvider`](../type-aliases/LineTokensProvider.md)

#### languageId?

`string`

#### markers?

[`FoldingMarkers`](../interfaces/FoldingMarkers.md)

#### maxLineLength?

`number`

## Returns

[`StructureNodeDraft`](../interfaces/StructureNodeDraft.md)[]
