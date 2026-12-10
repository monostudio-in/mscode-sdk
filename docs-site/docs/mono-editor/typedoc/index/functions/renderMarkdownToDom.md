# Function: renderMarkdownToDom()

> **renderMarkdownToDom**(`container`, `markdown`, `theme`, `defaultCodeLang?`, `options?`): `void`

Defined in: browser/render/markdownDom.ts:231

Safely renders Markdown into DOM elements (zero `innerHTML` usage).
Supports syntax-highlighted fenced code blocks, headings, bullet lists, dividers,
inline code, bold/italic emphasis, and validated http(s) links.

## Parameters

### container

`HTMLElement`

### markdown

`string`

### theme

[`ResolvedWidgetTheme`](../interfaces/ResolvedWidgetTheme.md)

### defaultCodeLang?

`string`

### options?

`MarkdownRenderOptions`

## Returns

`void`
