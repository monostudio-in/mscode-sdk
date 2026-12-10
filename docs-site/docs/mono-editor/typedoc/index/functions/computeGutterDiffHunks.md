# Function: computeGutterDiffHunks()

> **computeGutterDiffHunks**(`originalText`, `modifiedText`): [`IGutterDiffHunk`](../interfaces/IGutterDiffHunk.md)[]

Defined in: common/diff/unifiedPatch.ts:32

Computes normalized line changes between `originalText` and `modifiedText`
mapped to 1-based buffer line numbers and hunk metadata.

## Parameters

### originalText

`string`

### modifiedText

`string`

## Returns

[`IGutterDiffHunk`](../interfaces/IGutterDiffHunk.md)[]
