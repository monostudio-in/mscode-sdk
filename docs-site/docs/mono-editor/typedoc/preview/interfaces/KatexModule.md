# Interface: KatexModule

Defined in: preview/lazyLoaders.ts:11

Lazy dynamic `import()` loaders for KaTeX and Mermaid inside `@monostudio/editor/preview`.

Guarantees:
- Neither `katex` nor `mermaid` is ever bundled into editor core.
- `katex` is imported ONLY when Markdown actually contains `$...$` or `$$...$$`.
- `mermaid` is imported ONLY when Markdown actually contains a `mermaid` code fence.
- Mermaid is ALWAYS initialized with `securityLevel: 'strict'`.

## Methods

### render()

> **render**(`expression`, `baseNode`, `options?`): `void`

Defined in: preview/lazyLoaders.ts:12

#### Parameters

##### expression

`string`

##### baseNode

`HTMLElement`

##### options?

###### displayMode?

`boolean`

###### strict?

`boolean` \| `"warn"` \| `"error"` \| `"ignore"`

###### throwOnError?

`boolean`

###### trust?

`boolean`

#### Returns

`void`
