# Function: detectLineEmbeddedScope()

> **detectLineEmbeddedScope**(`model`, `lineNumber`, `languageId`): `LineEmbeddedInfo`

Defined in: common/color/colorEmbeddedScope.ts:19

Lightweight backward scan (capped for performance) that determines whether `lineNumber`
resides inside an HTML `<style>` or `<script>` tag, a custom HTML tag, or a JS/TS
tagged template literal (e.g. `` css`...` ``), plus embedded block-comment state.

## Parameters

### model

`LineSourceLike`

### lineNumber

`number`

### languageId

`string`

## Returns

`LineEmbeddedInfo`
