# Function: buildHunkPatch()

> **buildHunkPatch**(`relPath`, `originalText`, `modifiedText`, `hunk`): `string`

Defined in: common/diff/unifiedPatch.ts:289

Produces a unified patch that applies ONLY the given `hunk` from `modifiedText` onto `originalText`.

## Parameters

### relPath

`string`

### originalText

`string`

### modifiedText

`string`

### hunk

[`IGutterDiffHunk`](../interfaces/IGutterDiffHunk.md)

## Returns

`string`
