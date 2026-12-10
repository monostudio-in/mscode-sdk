# Function: computeDiff()

> **computeDiff**(`originalText`, `modifiedText`, `options?`): [`IDiffComputationResult`](../interfaces/IDiffComputationResult.md)

Defined in: common/diff/myersDiff.ts:358

Computes Monaco-compatible line & character diffs with timeout guard,
optional trimmed-whitespace comparison, and optional moved-block detection.

## Parameters

### originalText

`string`

### modifiedText

`string`

### options?

[`IDiffComputationOptions`](../interfaces/IDiffComputationOptions.md) = `{}`

## Returns

[`IDiffComputationResult`](../interfaces/IDiffComputationResult.md)
