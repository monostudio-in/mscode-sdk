# Function: renderHighlightedCodeToDom()

> **renderHighlightedCodeToDom**(`target`, `codeText`, `languageHint?`, `fallbackForeground?`, `tokenColorsOverride?`): `void`

Defined in: browser/render/markdownDom.ts:30

Safely renders syntax-highlighted code lines into `target` using Mono's active
tokenizer and theme colors (zero `innerHTML`).

## Parameters

### target

`HTMLElement`

### codeText

`string`

### languageHint?

`string`

### fallbackForeground?

`string`

### tokenColorsOverride?

[`MonoTokenTheme`](../type-aliases/MonoTokenTheme.md)

## Returns

`void`
