# Interface: MonoTokensProvider

Defined in: common/languages/tokenization/TokensProvider.ts:26

Expandable tokenization API (Monaco/VS Code style).

Implement for any language and register via `languages.registerTokensProvider`.
`state` carries multiline context (interned integer state ID recommended for O(1) equality).

## Properties

### languageId

> **languageId**: `string`

Defined in: common/languages/tokenization/TokensProvider.ts:28

Language id, e.g. 'javascript', 'python'

## Methods

### getInitialState()

> **getInitialState**(): `unknown`

Defined in: common/languages/tokenization/TokensProvider.ts:29

#### Returns

`unknown`

***

### tokenizeLine()

> **tokenizeLine**(`line`, `state`, `options?`): [`LineTokenizeResult`](LineTokenizeResult.md)

Defined in: common/languages/tokenization/TokensProvider.ts:36

Tokenize one line.

#### Parameters

##### line

`string`

full line text (no trailing \\n)

##### state

`unknown`

end-state from previous line

##### options?

[`TokenizeLineOptions`](TokenizeLineOptions.md)

safety caps (line length, regex time budget)

#### Returns

[`LineTokenizeResult`](LineTokenizeResult.md)
