# Interface: BracketColorizationRule

Defined in: common/brackets/bracketColorizerTypes.ts:8

## Extended by

- [`BracketPairColorizationOptions`](BracketPairColorizationOptions.md)

## Properties

### colors?

> `optional` **colors?**: readonly `string`[]

Defined in: common/brackets/bracketColorizerTypes.ts:13

Custom palette override (up to 5 colors). Falls back to active theme `rainbowBrackets`.

***

### enabled?

> `optional` **enabled?**: `boolean`

Defined in: common/brackets/bracketColorizerTypes.ts:9

***

### independentColorPoolPerBracketType?

> `optional` **independentColorPoolPerBracketType?**: `boolean`

Defined in: common/brackets/bracketColorizerTypes.ts:19

When true, each bracket pair type maintains its own independent nesting depth counter.

***

### maxLevels?

> `optional` **maxLevels?**: `number`

Defined in: common/brackets/bracketColorizerTypes.ts:11

Number of nesting color levels (clamped to 1..5).

***

### maxLineLength?

> `optional` **maxLineLength?**: `number`

Defined in: common/brackets/bracketColorizerTypes.ts:23

Skip scanning lines longer than this character count (perf cutoff).

***

### maxLines?

> `optional` **maxLines?**: `number`

Defined in: common/brackets/bracketColorizerTypes.ts:21

Skip colorization entirely for files exceeding this line count (perf cutoff).

***

### pairs?

> `optional` **pairs?**: readonly [`BracketPairDef`](../type-aliases/BracketPairDef.md)[]

Defined in: common/brackets/bracketColorizerTypes.ts:17

Single-character bracket pairs to colorize (default: (), [], {}).

***

### unexpectedColor?

> `optional` **unexpectedColor?**: `string`

Defined in: common/brackets/bracketColorizerTypes.ts:15

Custom color for unmatched closing brackets. Falls back to theme `unexpectedBracketColor`.
