# Function: parseSnippet()

> **parseSnippet**(`template`): [`ParsedSnippet`](../interfaces/ParsedSnippet.md)

Defined in: common/editOperations/SnippetSession.ts:28

Parses a VS Code / TextMate snippet template into plain expanded text + tabstop offsets.
Supports:
 - `$1`, `$2`, `$0`
 - `${1:placeholder}`
 - `${1|choiceA,choiceB,choiceC|}`
 - Escaped `\$`, `\}`, `\\`

## Parameters

### template

`string`

## Returns

[`ParsedSnippet`](../interfaces/ParsedSnippet.md)
