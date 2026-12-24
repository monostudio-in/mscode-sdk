# Class: MarkdownPreview

Defined in: preview/MarkdownPreview.ts:44

Reusable, CSP-safe Rich Markdown Preview renderer (`@monostudio/editor/preview`).

- Zero raw `.innerHTML =` — uses DOM builders, `katex.render()`, and `DOMParser('image/svg+xml')`.
- Dynamically lazy-loads `katex` ONLY when math (`$...$`/`$$...$$`) is present.
- Dynamically lazy-loads `mermaid` (with `securityLevel: 'strict'`) ONLY when ` ```mermaid ` is present.
- Syntax-highlights fenced code blocks using Mono's own `TokenizationSupport` + active theme.

## Constructors

### Constructor

> **new MarkdownPreview**(`host`, `options?`): `MarkdownPreview`

Defined in: preview/MarkdownPreview.ts:57

#### Parameters

##### host

`HTMLElement`

##### options?

[`MarkdownPreviewOptions`](../interfaces/MarkdownPreviewOptions.md) = `{}`

#### Returns

`MarkdownPreview`

## Methods

### dispose()

> **dispose**(): `void`

Defined in: preview/MarkdownPreview.ts:161

#### Returns

`void`

***

### getElement()

> **getElement**(): `HTMLDivElement`

Defined in: preview/MarkdownPreview.ts:86

#### Returns

`HTMLDivElement`

***

### renderNow()

> **renderNow**(`markdown`): `Promise`\<`void`\>

Defined in: preview/MarkdownPreview.ts:114

#### Parameters

##### markdown

`string`

#### Returns

`Promise`\<`void`\>

***

### setMarkdown()

> **setMarkdown**(`markdown`): `void`

Defined in: preview/MarkdownPreview.ts:98

#### Parameters

##### markdown

`string`

#### Returns

`void`

***

### setTheme()

> **setTheme**(`theme`): `void`

Defined in: preview/MarkdownPreview.ts:90

#### Parameters

##### theme

`Partial`\<[`MonoEditorTheme`](../../index/interfaces/MonoEditorTheme.md)\>

#### Returns

`void`
