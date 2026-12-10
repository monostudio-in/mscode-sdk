# Function: buildUnifiedPatch()

> **buildUnifiedPatch**(`relPath`, `originalText`, `targetText`, `contextLines?`): `string`

Defined in: common/diff/unifiedPatch.ts:104

Generates a standard context unified diff patch (`git apply` compatible)
transforming `originalText` into `targetText` for `relPath`.

## Parameters

### relPath

`string`

### originalText

`string`

### targetText

`string`

### contextLines?

`number` = `3`

## Returns

`string`
