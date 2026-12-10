# Interface: BracketPairColorizationOptions

Defined in: common/brackets/bracketColorizerTypes.ts:26

## Extends

- [`BracketColorizationRule`](BracketColorizationRule.md)

## Properties

### colors?

> `optional` **colors?**: readonly `string`[]

Defined in: common/brackets/bracketColorizerTypes.ts:13

Custom palette override (up to 5 colors). Falls back to active theme `rainbowBrackets`.

#### Inherited from

[`BracketColorizationRule`](BracketColorizationRule.md).[`colors`](BracketColorizationRule.md#colors)

***

### enabled

> **enabled**: `boolean`

Defined in: common/brackets/bracketColorizerTypes.ts:27

#### Overrides

[`BracketColorizationRule`](BracketColorizationRule.md).[`enabled`](BracketColorizationRule.md#enabled)

***

### independentColorPoolPerBracketType

> **independentColorPoolPerBracketType**: `boolean`

Defined in: common/brackets/bracketColorizerTypes.ts:30

When true, each bracket pair type maintains its own independent nesting depth counter.

#### Overrides

[`BracketColorizationRule`](BracketColorizationRule.md).[`independentColorPoolPerBracketType`](BracketColorizationRule.md#independentcolorpoolperbrackettype)

***

### languageRules?

> `optional` **languageRules?**: `Record`\<`string`, [`BracketColorizationRule`](BracketColorizationRule.md)\>

Defined in: common/brackets/bracketColorizerTypes.ts:34

Per-language rule overrides (e.g. `{ html: { pairs: [['(', ')'], ['[', ']'], ['{', '}']] } }`).

***

### maxLevels

> **maxLevels**: `number`

Defined in: common/brackets/bracketColorizerTypes.ts:28

Number of nesting color levels (clamped to 1..5).

#### Overrides

[`BracketColorizationRule`](BracketColorizationRule.md).[`maxLevels`](BracketColorizationRule.md#maxlevels)

***

### maxLineLength

> **maxLineLength**: `number`

Defined in: common/brackets/bracketColorizerTypes.ts:32

Skip scanning lines longer than this character count (perf cutoff).

#### Overrides

[`BracketColorizationRule`](BracketColorizationRule.md).[`maxLineLength`](BracketColorizationRule.md#maxlinelength)

***

### maxLines

> **maxLines**: `number`

Defined in: common/brackets/bracketColorizerTypes.ts:31

Skip colorization entirely for files exceeding this line count (perf cutoff).

#### Overrides

[`BracketColorizationRule`](BracketColorizationRule.md).[`maxLines`](BracketColorizationRule.md#maxlines)

***

### pairs

> **pairs**: readonly [`BracketPairDef`](../type-aliases/BracketPairDef.md)[]

Defined in: common/brackets/bracketColorizerTypes.ts:29

Single-character bracket pairs to colorize (default: (), [], {}).

#### Overrides

[`BracketColorizationRule`](BracketColorizationRule.md).[`pairs`](BracketColorizationRule.md#pairs)

***

### unexpectedColor?

> `optional` **unexpectedColor?**: `string`

Defined in: common/brackets/bracketColorizerTypes.ts:15

Custom color for unmatched closing brackets. Falls back to theme `unexpectedBracketColor`.

#### Inherited from

[`BracketColorizationRule`](BracketColorizationRule.md).[`unexpectedColor`](BracketColorizationRule.md#unexpectedcolor)
