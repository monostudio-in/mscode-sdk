# Function: createMarkdownPreview()

> **createMarkdownPreview**(`host`, `options?`): [`MarkdownPreview`](../classes/MarkdownPreview.md)

Defined in: preview/MarkdownPreview.ts:579

Optional Rich Markdown Preview package entry (`@monostudio/editor/preview`).

Intentionally separated from `@monostudio/editor` core so KaTeX and Mermaid are
never bundled into the core editor and are dynamically loaded via `import()`
only when Markdown content contains math (`$...$`/`$$...$$`) or Mermaid fences.

## Parameters

### host

`HTMLElement`

### options?

[`MarkdownPreviewOptions`](../interfaces/MarkdownPreviewOptions.md)

## Returns

[`MarkdownPreview`](../classes/MarkdownPreview.md)
