# Interface: TokenizeLineOptions

Defined in: common/languages/tokenization/TokensProvider.ts:6

## Properties

### maxLineLength?

> `optional` **maxLineLength?**: `number`

Defined in: common/languages/tokenization/TokensProvider.ts:8

Skip regex tokenization on lines longer than this length (fallback to 'plain').

***

### timeBudgetMs?

> `optional` **timeBudgetMs?**: `number`

Defined in: common/languages/tokenization/TokensProvider.ts:10

Soft wall-clock budget per line (ms) to guard against catastrophic backtracking.
