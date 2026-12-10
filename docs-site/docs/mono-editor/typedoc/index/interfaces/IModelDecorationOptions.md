# Interface: IModelDecorationOptions

Defined in: common/decorations/types.ts:51

## Properties

### className?

> `optional` **className?**: `string`

Defined in: common/decorations/types.ts:53

CSS class name (used for class-based heuristics & styling)

***

### glyphMarginClassName?

> `optional` **glyphMarginClassName?**: `string`

Defined in: common/decorations/types.ts:61

***

### glyphMarginColor?

> `optional` **glyphMarginColor?**: `string`

Defined in: common/decorations/types.ts:63

Mono canvas: direct glyph margin dot/badge color (e.g. `#e51400` for breakpoints).

***

### glyphMarginHoverMessage?

> `optional` **glyphMarginHoverMessage?**: `string` \| \{ `value`: `string`; \} \| `object`[]

Defined in: common/decorations/types.ts:58

***

### glyphMarginSymbol?

> `optional` **glyphMarginSymbol?**: `string`

Defined in: common/decorations/types.ts:65

Mono canvas: optional single-char or icon symbol in glyph margin (e.g. `●`, `◆`, `▸`).

***

### hoverMessage?

> `optional` **hoverMessage?**: `string` \| \{ `value`: `string`; \} \| `object`[]

Defined in: common/decorations/types.ts:57

***

### inlineClassName?

> `optional` **inlineClassName?**: `string`

Defined in: common/decorations/types.ts:55

Underline / squiggle

***

### isWholeLine?

> `optional` **isWholeLine?**: `boolean`

Defined in: common/decorations/types.ts:56

***

### linesDecorationsClassName?

> `optional` **linesDecorationsClassName?**: `string`

Defined in: common/decorations/types.ts:66

***

### linesDecorationsColor?

> `optional` **linesDecorationsColor?**: `string`

Defined in: common/decorations/types.ts:70

Mono canvas: direct gutter change bar color

***

### linesDecorationsKind?

> `optional` **linesDecorationsKind?**: `"added"` \| `"modified"` \| `"deleted"`

Defined in: common/decorations/types.ts:68

Mono canvas: semantic gutter diff bar kind

***

### minimap?

> `optional` **minimap?**: `object`

Defined in: common/decorations/types.ts:60

#### color

> **color**: `string`

#### position?

> `optional` **position?**: `number`

***

### monoAfterColor?

> `optional` **monoAfterColor?**: `string`

Defined in: common/decorations/types.ts:79

***

### monoAfterText?

> `optional` **monoAfterText?**: `string`

Defined in: common/decorations/types.ts:78

Mono canvas: optional trailing inline annotation rendered after end-of-line (e.g. Git Blame).

***

### monoBackgroundColor?

> `optional` **monoBackgroundColor?**: `string`

Defined in: common/decorations/types.ts:76

***

### monoUnderline?

> `optional` **monoUnderline?**: `"none"` \| `"solid"` \| `"squiggle"` \| `"dots"`

Defined in: common/decorations/types.ts:74

Mono canvas: explicit underline style

***

### monoUnderlineColor?

> `optional` **monoUnderlineColor?**: `string`

Defined in: common/decorations/types.ts:75

***

### overviewRuler?

> `optional` **overviewRuler?**: `object`

Defined in: common/decorations/types.ts:59

#### color

> **color**: `string`

#### position?

> `optional` **position?**: `number`

***

### stickiness?

> `optional` **stickiness?**: [`TrackedRangeStickiness`](../type-aliases/TrackedRangeStickiness.md)

Defined in: common/decorations/types.ts:71

***

### zIndex?

> `optional` **zIndex?**: `number`

Defined in: common/decorations/types.ts:72
