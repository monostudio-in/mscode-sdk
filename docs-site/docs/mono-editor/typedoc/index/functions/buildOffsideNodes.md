# Function: buildOffsideNodes()

> **buildOffsideNodes**(`model`, `rules`, `opts?`): [`StructureNodeDraft`](../interfaces/StructureNodeDraft.md)[]

Defined in: common/structure/engines/offsideEngine.ts:26

S2: Off-side indentation structure engine for Python, YAML, CoffeeScript, Nim, etc.
Handles multi-line bracket continuations (`(...)`, `[...]`, `{...}`), triple-quoted
docstrings (`"""` / `'''`), `#region`/`#endregion`, consecutive `#` comment runs,
and trims trailing blank lines from folded blocks.

## Parameters

### model

[`TextModel`](../classes/TextModel.md)

### rules

[`StructureLanguageRules`](../interfaces/StructureLanguageRules.md)

### opts?

#### languageId?

`string`

#### markers?

[`FoldingMarkers`](../interfaces/FoldingMarkers.md)

#### maxLineLength?

`number`

#### tabSize?

`number`

## Returns

[`StructureNodeDraft`](../interfaces/StructureNodeDraft.md)[]
