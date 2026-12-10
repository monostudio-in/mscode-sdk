# Type Alias: MarkdownBlock

> **MarkdownBlock** = \{ `inlines`: [`MarkdownInline`](MarkdownInline.md)[]; `level`: `1` \| `2` \| `3` \| `4` \| `5` \| `6`; `type`: `"heading"`; \} \| \{ `inlines`: [`MarkdownInline`](MarkdownInline.md)[]; `type`: `"paragraph"`; \} \| \{ `code`: `string`; `language`: `string`; `type`: `"code"`; \} \| \{ `expression`: `string`; `type`: `"mathBlock"`; \} \| \{ `blocks`: `MarkdownBlock`[]; `type`: `"blockquote"`; \} \| \{ `items`: `object`[]; `ordered`: `boolean`; `type`: `"list"`; \} \| \{ `alignments`: [`TableAlign`](TableAlign.md)[]; `headers`: [`MarkdownInline`](MarkdownInline.md)[][]; `rows`: [`MarkdownInline`](MarkdownInline.md)[][][]; `type`: `"table"`; \} \| \{ `type`: `"hr"`; \}

Defined in: preview/markdownParser.ts:20
