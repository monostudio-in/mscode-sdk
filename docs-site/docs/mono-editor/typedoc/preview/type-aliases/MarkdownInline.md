# Type Alias: MarkdownInline

> **MarkdownInline** = \{ `type`: `"text"`; `value`: `string`; \} \| \{ `type`: `"code"`; `value`: `string`; \} \| \{ `type`: `"math"`; `value`: `string`; \} \| \{ `children`: `MarkdownInline`[]; `type`: `"strong"`; \} \| \{ `children`: `MarkdownInline`[]; `type`: `"emphasis"`; \} \| \{ `children`: `MarkdownInline`[]; `type`: `"strike"`; \} \| \{ `href`: `string`; `label`: `MarkdownInline`[]; `type`: `"link"`; \} \| \{ `alt`: `string`; `src`: `string`; `type`: `"image"`; \}

Defined in: preview/markdownParser.ts:8

Pure, DOM-free Markdown block & inline parser for `@monostudio/editor/preview`.
Supports GFM tables, task lists, fenced code blocks (incl. Mermaid),
display (`$$...$$`) and inline (`$...$`) LaTeX math, headings, blockquotes,
links/images (with safe URL protocol filtering), bold/italic/strike, and inline code.
