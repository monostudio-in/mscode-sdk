# Function: findMatchingBracket()

> **findMatchingBracket**(`model`, `position`, `config`, `getTokenTypeAt?`, `maxScanLines?`): [`BracketMatchPair`](../interfaces/BracketMatchPair.md)

Defined in: common/editOperations/CodeFeatures.ts:48

Finds the matching opening/closing bracket pair adjacent to `position`.
Uses `config.brackets` and ignores brackets inside string/comment tokens.

## Parameters

### model

[`TextModel`](../classes/TextModel.md)

### position

[`IPosition`](../interfaces/IPosition.md)

### config

[`LanguageConfiguration`](../interfaces/LanguageConfiguration.md)

### getTokenTypeAt?

(`lineNumber`, `column`) => `string`

### maxScanLines?

`number` = `600`

## Returns

[`BracketMatchPair`](../interfaces/BracketMatchPair.md)
