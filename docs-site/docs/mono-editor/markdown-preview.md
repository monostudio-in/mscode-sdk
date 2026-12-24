---
title: Rich Markdown Preview (@monostudio/editor/preview)
description: Separate lazy-loaded MarkdownPreview entry point with CSP-safe DOM rendering, TokenizationSupport code highlighting, KaTeX math, and strict-mode Mermaid diagrams.
---

# Rich Markdown Preview (`@monostudio/editor/preview`)

`@monostudio/editor/preview` is an optional sub-entry point of `@monostudio/editor`. It is intentionally isolated from editor core so heavy runtime libraries (`katex` and `mermaid`) are **never bundled into the core editor** and are dynamically imported (`import()`) **only when** Markdown actually contains math expressions or Mermaid code fences.

---

## Security & Architecture Highlights

- **Zero raw `.innerHTML =`:** Built using DOM construction helpers, `katex.render()`, and `DOMParser('image/svg+xml')`.
- **Safe URL Sanitization:** [`sanitizePreviewUrl`](./typedoc/preview/functions/sanitizePreviewUrl.md) filters unsafe protocols (`javascript:`, `vbscript:`, etc.) before setting `href` or `src`.
- **Strict Mermaid Sandbox:** `loadMermaid()` always passes [`MERMAID_STRICT_CONFIG`](./typedoc/preview/variables/MERMAID_STRICT_CONFIG.md) (`securityLevel: 'strict'`, `startOnLoad: false`, `suppressErrorRendering: true`).
- **Syntax Highlighted Fences:** Fenced code blocks use Mono Editor's own `TokenizationSupport` and active [`MonoEditorTheme`](./typedoc/index/interfaces/MonoEditorTheme.md).

---

## Quick Usage

```ts
import { createMarkdownPreview } from '@monostudio/editor/preview';

const host = document.getElementById('preview-pane')!;
const preview = createMarkdownPreview(host, {
  debounceMs: 120,
  theme: {
    background: '#1e1e1e',
    foreground: '#d4d4d4',
  },
});

preview.setMarkdown(`# Architecture

\`\`\`mermaid
graph LR
  A[TextModel] --> B[CanvasRenderer]
\`\`\`

Inline math: $E = mc^2$
`);

// Later: sync theme changes or dispose
preview.setTheme({ background: '#ffffff', foreground: '#1f2328' });
preview.dispose();
```

---

## API Reference

### `MarkdownPreview` & `createMarkdownPreview`

- Factory: [`createMarkdownPreview`](./typedoc/preview/functions/createMarkdownPreview.md)`(host: HTMLElement, options?: MarkdownPreviewOptions)` -> [`MarkdownPreview`](./typedoc/preview/classes/MarkdownPreview.md)
- Options ([`MarkdownPreviewOptions`](./typedoc/preview/interfaces/MarkdownPreviewOptions.md)): `theme?: Partial<MonoEditorTheme>`, `debounceMs?: number` (default `120`), `fontFamily?: string`, `monoFontFamily?: string`
- Instance methods on `MarkdownPreview`:
  - `getElement(): HTMLDivElement`
  - `setTheme(theme: Partial<MonoEditorTheme>): void`
  - `setMarkdown(markdown: string): void` (debounced)
  - `async renderNow(markdown: string): Promise<void>` (immediate render)
  - `dispose(): void`

### Markdown AST & Feature Scanner

- [`parseMarkdownBlocks`](./typedoc/preview/functions/parseMarkdownBlocks.md)`(markdown)` -> [`MarkdownBlock`](./typedoc/preview/type-aliases/MarkdownBlock.md)[] (`heading`, `paragraph`, `code`, `mermaid`, `math`, `blockquote`, `list`, `table`, `hr`, `callout`, etc.)
- [`parseMarkdownInlines`](./typedoc/preview/functions/parseMarkdownInlines.md)`(text)` -> [`MarkdownInline`](./typedoc/preview/type-aliases/MarkdownInline.md)[]
- [`scanMarkdownFeatures`](./typedoc/preview/functions/scanMarkdownFeatures.md)`(markdown)` -> [`MarkdownFeatureScan`](./typedoc/preview/interfaces/MarkdownFeatureScan.md) (`hasMath`, `hasMermaid`)
- [`sanitizePreviewUrl`](./typedoc/preview/functions/sanitizePreviewUrl.md)`(url)` -> `string | null`
- [`TableAlign`](./typedoc/preview/type-aliases/TableAlign.md): `'left' | 'center' | 'right' | null`

### Lazy KaTeX & Mermaid Loaders

- [`loadKatex`](./typedoc/preview/functions/loadKatex.md)`()` -> `Promise<KatexModule>` ([`KatexModule`](./typedoc/preview/interfaces/KatexModule.md))
- [`loadMermaid`](./typedoc/preview/functions/loadMermaid.md)`(isDark: boolean)` -> `Promise<MermaidModule>` ([`MermaidModule`](./typedoc/preview/interfaces/MermaidModule.md))
- [`MERMAID_STRICT_CONFIG`](./typedoc/preview/variables/MERMAID_STRICT_CONFIG.md): `{ startOnLoad: false, securityLevel: 'strict', suppressErrorRendering: true }`
- Loader inspection helpers (useful in tests): [`getPreviewLoaderStats`](./typedoc/preview/functions/getPreviewLoaderStats.md)`()` -> `{ katexLoads, mermaidLoads }`, [`resetPreviewLoaderState`](./typedoc/preview/functions/resetPreviewLoaderState.md)`()`

Full generated module index: [`@monostudio/editor/preview` TypeDoc](./typedoc/preview/index.md).
