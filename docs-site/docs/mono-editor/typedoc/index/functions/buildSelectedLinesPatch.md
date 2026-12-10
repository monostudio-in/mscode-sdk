# Function: buildSelectedLinesPatch()

> **buildSelectedLinesPatch**(`relPath`, `originalText`, `modifiedText`, `selectedModifiedRange`, `selectedOriginalRange?`): `string`

Defined in: common/diff/unifiedPatch.ts:320

Produces a unified patch applying ONLY hunks / lines intersecting the provided
1-based line ranges in `modifiedText` (and optional `originalText` line ranges for pure deletions).

## Parameters

### relPath

`string`

### originalText

`string`

### modifiedText

`string`

### selectedModifiedRange

#### endLineNumber

`number`

#### startLineNumber

`number`

### selectedOriginalRange?

#### endLineNumber

`number`

#### startLineNumber

`number`

## Returns

`string`
