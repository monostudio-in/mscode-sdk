# Class: GhostTextModel

Defined in: common/virtualText/GhostTextModel.ts:33

Pure DOM-free state model for Universal Multiline Ghost Text.

Supports two complementary workflows simultaneously:
 1. Standard Monaco/Copilot `InlineCompletionsProvider` suggestions (with cycling `next`/`prev`,
    partial word/line accept, and automatic clear on unrelated edits).
 2. Direct imperative plugin API `setGhostTexts(items, owner)` / `clearGhostTexts(owner)`
    allowing Copilot, Codex, or multi-hunk edit-preview plugins to place multiline ghost text
    at ANY line and ANY column simultaneously.

## Constructors

### Constructor

> **new GhostTextModel**(): `GhostTextModel`

#### Returns

`GhostTextModel`

## Methods

### clearGhostTexts()

> **clearGhostTexts**(`owner?`): `void`

Defined in: common/virtualText/GhostTextModel.ts:75

Clears ghost texts for a specific owner, or ALL ghost texts (including provider items) when omitted.

#### Parameters

##### owner?

`string`

#### Returns

`void`

***

### consumeAccept()

> **consumeAccept**(`mode`, `caret?`): [`GhostAcceptResult`](../interfaces/GhostAcceptResult.md)

Defined in: common/virtualText/GhostTextModel.ts:219

Computes the full, word, or line acceptance edit and updates remaining ghost text cleanly.

#### Parameters

##### mode

`"full"` \| `"word"` \| `"line"`

##### caret?

###### column

`number`

###### lineNumber

`number`

#### Returns

[`GhostAcceptResult`](../interfaces/GhostAcceptResult.md)

***

### getActiveCandidateIndex()

> **getActiveCandidateIndex**(): `number`

Defined in: common/virtualText/GhostTextModel.ts:56

#### Returns

`number`

***

### getAllActive()

> **getAllActive**(): [`NormalizedGhostText`](../interfaces/NormalizedGhostText.md)[]

Defined in: common/virtualText/GhostTextModel.ts:147

Returns all currently visible ghost texts (active provider candidate + all imperative owner items).

#### Returns

[`NormalizedGhostText`](../interfaces/NormalizedGhostText.md)[]

***

### getCandidateCount()

> **getCandidateCount**(): `number`

Defined in: common/virtualText/GhostTextModel.ts:52

#### Returns

`number`

***

### getInlineRunsForLine()

> **getInlineRunsForLine**(`lineNumber`): [`InlineGhostRun`](../interfaces/InlineGhostRun.md)[]

Defined in: common/virtualText/GhostTextModel.ts:176

Inline first-line ghost runs anchored on `lineNumber`.

#### Parameters

##### lineNumber

`number`

#### Returns

[`InlineGhostRun`](../interfaces/InlineGhostRun.md)[]

***

### getPrimaryAcceptTarget()

> **getPrimaryAcceptTarget**(`caret?`): [`NormalizedGhostText`](../interfaces/NormalizedGhostText.md)

Defined in: common/virtualText/GhostTextModel.ts:159

Returns the primary ghost text item to accept (prefers active provider item, then item at caret, then first).

#### Parameters

##### caret?

###### column

`number`

###### lineNumber

`number`

#### Returns

[`NormalizedGhostText`](../interfaces/NormalizedGhostText.md)

***

### getVersion()

> **getVersion**(): `number`

Defined in: common/virtualText/GhostTextModel.ts:40

#### Returns

`number`

***

### getVirtualRowsForLine()

> **getVirtualRowsForLine**(`params`): [`VirtualGhostRow`](../interfaces/VirtualGhostRow.md)[]

Defined in: common/virtualText/GhostTextModel.ts:192

Wrapped virtual continuation rows inserted immediately beneath `lineNumber`.

#### Parameters

##### params

###### charWidth

`number`

###### effectiveWrap

`boolean`

###### lineNumber

`number`

###### measureText

(`text`) => `number`

###### wrapWidthPx

`number`

#### Returns

[`VirtualGhostRow`](../interfaces/VirtualGhostRow.md)[]

***

### hasAny()

> **hasAny**(): `boolean`

Defined in: common/virtualText/GhostTextModel.ts:44

#### Returns

`boolean`

***

### nextCandidate()

> **nextCandidate**(): `boolean`

Defined in: common/virtualText/GhostTextModel.ts:131

#### Returns

`boolean`

***

### onDocumentEdit()

> **onDocumentEdit**(`startLine`, `lineDelta`): `void`

Defined in: common/virtualText/GhostTextModel.ts:272

Handles a document edit: clears `autoClearOnEdit` items and shifts persistent
(`autoClearOnEdit: false`) preview anchors below the edit by `lineDelta`.

#### Parameters

##### startLine

`number`

##### lineDelta

`number`

#### Returns

`void`

***

### prevCandidate()

> **prevCandidate**(): `boolean`

Defined in: common/virtualText/GhostTextModel.ts:138

#### Returns

`boolean`

***

### setGhostTexts()

> **setGhostTexts**(`items`, `owner?`): `void`

Defined in: common/virtualText/GhostTextModel.ts:61

Sets imperative ghost text items for `owner` (default `'default'`).

#### Parameters

##### items

readonly [`GhostTextItem`](../interfaces/GhostTextItem.md)[]

##### owner?

`string` = `'default'`

#### Returns

`void`

***

### setProviderCandidates()

> **setProviderCandidates**(`items`, `fallbackPos`): `void`

Defined in: common/virtualText/GhostTextModel.ts:99

Sets inline completion candidates returned by `InlineCompletionsProvider`.

#### Parameters

##### items

readonly [`InlineCompletionItem`](../interfaces/InlineCompletionItem.md)[]

##### fallbackPos

###### column

`number`

###### lineNumber

`number`

#### Returns

`void`
