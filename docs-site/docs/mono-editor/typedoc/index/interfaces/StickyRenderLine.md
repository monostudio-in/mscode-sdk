# Interface: StickyRenderLine

Defined in: common/viewModel/StickyScroll.ts:65

## Properties

### caretColumn?

> `optional` **caretColumn?**: `number`

Defined in: common/viewModel/StickyScroll.ts:72

Active-line sticky: show caret at this 1-based column

***

### kind?

> `optional` **kind?**: `"scope"` \| `"active"`

Defined in: common/viewModel/StickyScroll.ts:74

'scope' | 'active'

***

### lineNumber

> **lineNumber**: `number`

Defined in: common/viewModel/StickyScroll.ts:66

***

### visibility

> **visibility**: `number`

Defined in: common/viewModel/StickyScroll.ts:70

1 = full, <1 when partially pushed off

***

### y

> **y**: `number`

Defined in: common/viewModel/StickyScroll.ts:68

CSS y inside the sticky region (may be negative for the pushed line)
