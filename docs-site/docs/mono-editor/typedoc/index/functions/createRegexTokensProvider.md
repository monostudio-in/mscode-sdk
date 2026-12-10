# Function: createRegexTokensProvider()

> **createRegexTokensProvider**(`opts`): [`MonoTokensProvider`](../interfaces/MonoTokensProvider.md)

Defined in: common/languages/tokenization/createRegexTokensProvider.ts:42

Helper for host apps and built-in languages without needing a custom state stack.
Enforces `maxLineLength` and a per-line regex wall-clock time budget.

## Parameters

### opts

[`RegexProviderOptions`](../interfaces/RegexProviderOptions.md)

## Returns

[`MonoTokensProvider`](../interfaces/MonoTokensProvider.md)
