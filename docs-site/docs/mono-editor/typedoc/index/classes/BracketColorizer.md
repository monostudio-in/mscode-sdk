# Class: BracketColorizer

Defined in: common/brackets/BracketColorizer.ts:49

Incremental, token-aware, 5-level Rainbow Bracket Pair Colorizer.

- Uses hash-consed interned integer state IDs (`StateInterner`) for O(1)
  per-line convergence when editing.
- Skips brackets inside `comment`, `string`, `stringEscape`, and `regexp` tokens
  while colorizing brackets inside template literal `${...}` expressions.
- Enforces large-file cutoffs (`maxLines`, `maxLineLength`) to guarantee
  60fps responsiveness on 50k+ line files.

## Constructors

### Constructor

> **new BracketColorizer**(`options?`, `languageId?`): `BracketColorizer`

Defined in: common/brackets/BracketColorizer.ts:66

#### Parameters

##### options?

`Partial`\<[`BracketPairColorizationOptions`](../interfaces/BracketPairColorizationOptions.md)\>

##### languageId?

`string` = `'plaintext'`

#### Returns

`BracketColorizer`

## Methods

### applyChange()

> **applyChange**(`startLine`, `lineDelta?`, `versionId?`): `void`

Defined in: common/brackets/BracketColorizer.ts:118

Invalidate from `startLine` (1-based) onward. Existing end-states at lines
>= `startLine` are preserved in `endStates` only when line counts did not shift,
allowing O(1) convergence during same-line typing; structural line changes clear
the tail safely.

#### Parameters

##### startLine

`number`

##### lineDelta?

`number` = `0`

##### versionId?

`number`

#### Returns

`void`

***

### getLineBrackets()

> **getLineBrackets**(`model`, `lineNumber`, `getLineTokens?`): readonly [`LineBracketColor`](../interfaces/LineBracketColor.md)[]

Defined in: common/brackets/BracketColorizer.ts:137

Returns 0-based column bracket color entries for 1-based `lineNumber`.
Returns an empty array when disabled, cut off by large-file limits, or
when no brackets appear on the line.

#### Parameters

##### model

[`TextModel`](TextModel.md)

##### lineNumber

`number`

##### getLineTokens?

[`LineTokensLookup`](../type-aliases/LineTokensLookup.md)

#### Returns

readonly [`LineBracketColor`](../interfaces/LineBracketColor.md)[]

***

### getOptions()

> **getOptions**(): [`BracketPairColorizationOptions`](../interfaces/BracketPairColorizationOptions.md)

Defined in: common/brackets/BracketColorizer.ts:71

#### Returns

[`BracketPairColorizationOptions`](../interfaces/BracketPairColorizationOptions.md)

***

### invalidateAll()

> **invalidateAll**(): `void`

Defined in: common/brackets/BracketColorizer.ts:104

#### Returns

`void`

***

### resolveColor()

> **resolveColor**(`entry`, `themeRainbowColors`, `themeUnexpectedColor`): `string`

Defined in: common/brackets/BracketColorizer.ts:170

Returns the resolved palette color for a given `LineBracketColor`.

#### Parameters

##### entry

[`LineBracketColor`](../interfaces/LineBracketColor.md)

##### themeRainbowColors

readonly `string`[]

##### themeUnexpectedColor

`string`

#### Returns

`string`

***

### setLanguageId()

> **setLanguageId**(`languageId`): `void`

Defined in: common/brackets/BracketColorizer.ts:80

#### Parameters

##### languageId

`string`

#### Returns

`void`

***

### setOptions()

> **setOptions**(`options?`): `void`

Defined in: common/brackets/BracketColorizer.ts:75

#### Parameters

##### options?

`Partial`\<[`BracketPairColorizationOptions`](../interfaces/BracketPairColorizationOptions.md)\>

#### Returns

`void`
