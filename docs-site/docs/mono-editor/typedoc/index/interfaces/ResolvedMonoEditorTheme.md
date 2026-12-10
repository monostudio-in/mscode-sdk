# Interface: ResolvedMonoEditorTheme

Defined in: platform/theme/types.ts:46

Resolved colors the canvas editor consumes

## Extends

- [`MonoEditorTheme`](MonoEditorTheme.md)

## Properties

### background

> **background**: `string`

Defined in: common/config/themeTypes.ts:8

#### Inherited from

[`MonoEditorTheme`](MonoEditorTheme.md).[`background`](MonoEditorTheme.md#background)

***

### caret

> **caret**: `string`

Defined in: common/config/themeTypes.ts:12

#### Inherited from

[`MonoEditorTheme`](MonoEditorTheme.md).[`caret`](MonoEditorTheme.md#caret)

***

### colors

> **colors**: `Record`\<`string`, `string`\>

Defined in: platform/theme/types.ts:49

Raw VS Code color map for future widgets (suggest, hover, …)

***

### documentHighlightRead?

> `optional` **documentHighlightRead?**: `string`

Defined in: common/config/themeTypes.ts:30

Document highlight fill for Read occurrences.

#### Inherited from

[`MonoEditorTheme`](MonoEditorTheme.md).[`documentHighlightRead`](MonoEditorTheme.md#documenthighlightread)

***

### documentHighlightWrite?

> `optional` **documentHighlightWrite?**: `string`

Defined in: common/config/themeTypes.ts:32

Document highlight fill for Write occurrences.

#### Inherited from

[`MonoEditorTheme`](MonoEditorTheme.md).[`documentHighlightWrite`](MonoEditorTheme.md#documenthighlightwrite)

***

### foldBackground?

> `optional` **foldBackground?**: `string`

Defined in: common/config/themeTypes.ts:38

Subtle highlight background for collapsed fold header lines.

#### Inherited from

[`MonoEditorTheme`](MonoEditorTheme.md).[`foldBackground`](MonoEditorTheme.md#foldbackground)

***

### foreground

> **foreground**: `string`

Defined in: common/config/themeTypes.ts:9

#### Inherited from

[`MonoEditorTheme`](MonoEditorTheme.md).[`foreground`](MonoEditorTheme.md#foreground)

***

### ghostTextForeground?

> `optional` **ghostTextForeground?**: `string`

Defined in: common/config/themeTypes.ts:24

Faded greyish foreground for inline & multiline Ghost Text.

#### Inherited from

[`MonoEditorTheme`](MonoEditorTheme.md).[`ghostTextForeground`](MonoEditorTheme.md#ghosttextforeground)

***

### gutterBackground

> **gutterBackground**: `string`

Defined in: common/config/themeTypes.ts:10

#### Inherited from

[`MonoEditorTheme`](MonoEditorTheme.md).[`gutterBackground`](MonoEditorTheme.md#gutterbackground)

***

### gutterForeground

> **gutterForeground**: `string`

Defined in: common/config/themeTypes.ts:11

#### Inherited from

[`MonoEditorTheme`](MonoEditorTheme.md).[`gutterForeground`](MonoEditorTheme.md#gutterforeground)

***

### hoverRangeBackground?

> `optional` **hoverRangeBackground?**: `string`

Defined in: common/config/themeTypes.ts:34

Translucent highlight fill for active hover range.

#### Inherited from

[`MonoEditorTheme`](MonoEditorTheme.md).[`hoverRangeBackground`](MonoEditorTheme.md#hoverrangebackground)

***

### inlayHintBackground?

> `optional` **inlayHintBackground?**: `string`

Defined in: common/config/themeTypes.ts:28

Inlay hint chip subtle background fill.

#### Inherited from

[`MonoEditorTheme`](MonoEditorTheme.md).[`inlayHintBackground`](MonoEditorTheme.md#inlayhintbackground)

***

### inlayHintForeground?

> `optional` **inlayHintForeground?**: `string`

Defined in: common/config/themeTypes.ts:26

Inlay hint chip text color.

#### Inherited from

[`MonoEditorTheme`](MonoEditorTheme.md).[`inlayHintForeground`](MonoEditorTheme.md#inlayhintforeground)

***

### lineHighlight

> **lineHighlight**: `string`

Defined in: common/config/themeTypes.ts:14

#### Inherited from

[`MonoEditorTheme`](MonoEditorTheme.md).[`lineHighlight`](MonoEditorTheme.md#linehighlight)

***

### lineHighlightBorder?

> `optional` **lineHighlightBorder?**: `string`

Defined in: common/config/themeTypes.ts:16

Optional outline border color when active line highlight style is set to 'border'.

#### Inherited from

[`MonoEditorTheme`](MonoEditorTheme.md).[`lineHighlightBorder`](MonoEditorTheme.md#linehighlightborder)

***

### linkForeground?

> `optional` **linkForeground?**: `string`

Defined in: common/config/themeTypes.ts:36

Underline/accent color for clickable document links.

#### Inherited from

[`MonoEditorTheme`](MonoEditorTheme.md).[`linkForeground`](MonoEditorTheme.md#linkforeground)

***

### rainbowBrackets?

> `optional` **rainbowBrackets?**: readonly `string`[]

Defined in: common/config/themeTypes.ts:20

Up to 5 theme-harmonic colors for Rainbow Bracket Pair Colorization.

#### Inherited from

[`MonoEditorTheme`](MonoEditorTheme.md).[`rainbowBrackets`](MonoEditorTheme.md#rainbowbrackets)

***

### selection

> **selection**: `string`

Defined in: common/config/themeTypes.ts:13

#### Inherited from

[`MonoEditorTheme`](MonoEditorTheme.md).[`selection`](MonoEditorTheme.md#selection)

***

### themeId

> **themeId**: `string`

Defined in: platform/theme/types.ts:50

***

### tokenColors

> **tokenColors**: [`MonoTokenTheme`](../type-aliases/MonoTokenTheme.md)

Defined in: platform/theme/types.ts:47

Syntax token colors (VS Code style). Missing keys fall back to DEFAULT_TOKEN_COLORS.

#### Overrides

[`MonoEditorTheme`](MonoEditorTheme.md).[`tokenColors`](MonoEditorTheme.md#tokencolors)

***

### unexpectedBracketColor?

> `optional` **unexpectedBracketColor?**: `string`

Defined in: common/config/themeTypes.ts:22

Highlight color for unexpected/unmatched closing brackets.

#### Inherited from

[`MonoEditorTheme`](MonoEditorTheme.md).[`unexpectedBracketColor`](MonoEditorTheme.md#unexpectedbracketcolor)
