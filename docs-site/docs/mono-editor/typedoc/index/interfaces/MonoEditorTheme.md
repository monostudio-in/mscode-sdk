# Interface: MonoEditorTheme

Defined in: common/config/themeTypes.ts:7

## Extended by

- [`ResolvedMonoEditorTheme`](ResolvedMonoEditorTheme.md)

## Properties

### background

> **background**: `string`

Defined in: common/config/themeTypes.ts:8

***

### caret

> **caret**: `string`

Defined in: common/config/themeTypes.ts:12

***

### documentHighlightRead?

> `optional` **documentHighlightRead?**: `string`

Defined in: common/config/themeTypes.ts:30

Document highlight fill for Read occurrences.

***

### documentHighlightWrite?

> `optional` **documentHighlightWrite?**: `string`

Defined in: common/config/themeTypes.ts:32

Document highlight fill for Write occurrences.

***

### foldBackground?

> `optional` **foldBackground?**: `string`

Defined in: common/config/themeTypes.ts:38

Subtle highlight background for collapsed fold header lines.

***

### foreground

> **foreground**: `string`

Defined in: common/config/themeTypes.ts:9

***

### ghostTextForeground?

> `optional` **ghostTextForeground?**: `string`

Defined in: common/config/themeTypes.ts:24

Faded greyish foreground for inline & multiline Ghost Text.

***

### gutterBackground

> **gutterBackground**: `string`

Defined in: common/config/themeTypes.ts:10

***

### gutterForeground

> **gutterForeground**: `string`

Defined in: common/config/themeTypes.ts:11

***

### hoverRangeBackground?

> `optional` **hoverRangeBackground?**: `string`

Defined in: common/config/themeTypes.ts:34

Translucent highlight fill for active hover range.

***

### inlayHintBackground?

> `optional` **inlayHintBackground?**: `string`

Defined in: common/config/themeTypes.ts:28

Inlay hint chip subtle background fill.

***

### inlayHintForeground?

> `optional` **inlayHintForeground?**: `string`

Defined in: common/config/themeTypes.ts:26

Inlay hint chip text color.

***

### lineHighlight

> **lineHighlight**: `string`

Defined in: common/config/themeTypes.ts:14

***

### lineHighlightBorder?

> `optional` **lineHighlightBorder?**: `string`

Defined in: common/config/themeTypes.ts:16

Optional outline border color when active line highlight style is set to 'border'.

***

### linkForeground?

> `optional` **linkForeground?**: `string`

Defined in: common/config/themeTypes.ts:36

Underline/accent color for clickable document links.

***

### rainbowBrackets?

> `optional` **rainbowBrackets?**: readonly `string`[]

Defined in: common/config/themeTypes.ts:20

Up to 5 theme-harmonic colors for Rainbow Bracket Pair Colorization.

***

### selection

> **selection**: `string`

Defined in: common/config/themeTypes.ts:13

***

### tokenColors?

> `optional` **tokenColors?**: [`MonoTokenTheme`](../type-aliases/MonoTokenTheme.md)

Defined in: common/config/themeTypes.ts:18

Syntax token colors (VS Code style). Missing keys fall back to DEFAULT_TOKEN_COLORS.

***

### unexpectedBracketColor?

> `optional` **unexpectedBracketColor?**: `string`

Defined in: common/config/themeTypes.ts:22

Highlight color for unexpected/unmatched closing brackets.
