# Interface: MarkdownPreviewOptions

Defined in: preview/MarkdownPreview.ts:15

## Properties

### debounceMs?

> `optional` **debounceMs?**: `number`

Defined in: preview/MarkdownPreview.ts:19

Debounce delay in ms for `setMarkdown()`. Default `120`.

***

### fontFamily?

> `optional` **fontFamily?**: `string`

Defined in: preview/MarkdownPreview.ts:21

Optional custom font stack for prose.

***

### monoFontFamily?

> `optional` **monoFontFamily?**: `string`

Defined in: preview/MarkdownPreview.ts:23

Optional monospace font stack for code blocks.

***

### theme?

> `optional` **theme?**: `Partial`\<[`MonoEditorTheme`](../../index/interfaces/MonoEditorTheme.md)\>

Defined in: preview/MarkdownPreview.ts:17

Initial editor theme to harmonize preview surface & code syntax colors.
