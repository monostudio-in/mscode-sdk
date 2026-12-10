# Function: scanDocumentBrackets()

> **scanDocumentBrackets**(`model`, `opts?`): [`BracketScanResult`](../interfaces/BracketScanResult.md)

Defined in: common/structure/bracketScan.ts:57

Single-pass token-aware (or built-in lexical) bracket, block-comment, and
multi-line string scanner. Strictly DOM-free and safe against unterminated
literals or malformed regexes.

## Parameters

### model

[`TextModel`](../classes/TextModel.md)

### opts?

[`BracketScanOptions`](../interfaces/BracketScanOptions.md) = `{}`

## Returns

[`BracketScanResult`](../interfaces/BracketScanResult.md)
