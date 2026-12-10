# Interface: VisualLine

Defined in: common/viewModel/ViewLineProjection.ts:14

## Properties

### endCol

> **endCol**: `number`

Defined in: common/viewModel/ViewLineProjection.ts:22

1-based exclusive end column in `modelLine` (equals `line.length + 1` on last segment)

***

### ghostItalic?

> `optional` **ghostItalic?**: `boolean`

Defined in: common/viewModel/ViewLineProjection.ts:36

Optional italic flag for virtual ghost row.

***

### ghostItemId?

> `optional` **ghostItemId?**: `string`

Defined in: common/viewModel/ViewLineProjection.ts:34

Owning ghost item id for a virtual ghost row.

***

### ghostText?

> `optional` **ghostText?**: `string`

Defined in: common/viewModel/ViewLineProjection.ts:32

Rendered text for a virtual ghost row.

***

### isFirstSegment

> **isFirstSegment**: `boolean`

Defined in: common/viewModel/ViewLineProjection.ts:24

True for the first visual row of `modelLine` (shows line number & fold chevron)

***

### isLastSegment

> **isLastSegment**: `boolean`

Defined in: common/viewModel/ViewLineProjection.ts:26

True for the last visual row of `modelLine` (shows fold `...` badge when collapsed)

***

### isVirtualGhost?

> `optional` **isVirtualGhost?**: `boolean`

Defined in: common/viewModel/ViewLineProjection.ts:30

True when this visual row is a virtual multiline ghost-text continuation row (blank gutter).

***

### modelLine

> **modelLine**: `number`

Defined in: common/viewModel/ViewLineProjection.ts:18

1-based model line number (for virtual ghost rows, the anchor line above it)

***

### startCol

> **startCol**: `number`

Defined in: common/viewModel/ViewLineProjection.ts:20

1-based inclusive start column in `modelLine`

***

### visualRow

> **visualRow**: `number`

Defined in: common/viewModel/ViewLineProjection.ts:16

0-based visual row index in the viewport document

***

### wrapIndentPx

> **wrapIndentPx**: `number`

Defined in: common/viewModel/ViewLineProjection.ts:28

Pixel X indentation applied to wrapped continuation segments (0 on first segment)
