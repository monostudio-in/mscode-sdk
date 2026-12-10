# Function: createMarkdownTokensProvider()

> **createMarkdownTokensProvider**(`languageId?`): [`MonoTokensProvider`](../interfaces/MonoTokensProvider.md)

Defined in: common/languages/defaults/markdown.ts:69

Rich stateful Markdown tokenizer with:
- Embedded syntax highlighting inside fenced code blocks (delegated to registered Mono tokenizers)
- Inline `$...$` and multiline display `$$...$$` LaTeX math highlighting
- Headings, bold, italic, strikethrough, inline code, links/images, tables, blockquotes, task lists

## Parameters

### languageId?

`string` = `'markdown'`

## Returns

[`MonoTokensProvider`](../interfaces/MonoTokensProvider.md)
