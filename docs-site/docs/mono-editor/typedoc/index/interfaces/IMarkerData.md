# Interface: IMarkerData

Defined in: common/decorations/types.ts:31

## Extended by

- [`IMarker`](IMarker.md)

## Properties

### code?

> `optional` **code?**: `string` \| \{ `target?`: `string`; `value`: `string`; \}

Defined in: common/decorations/types.ts:39

***

### endColumn

> **endColumn**: `number`

Defined in: common/decorations/types.ts:37

***

### endLineNumber

> **endLineNumber**: `number`

Defined in: common/decorations/types.ts:36

***

### message

> **message**: `string`

Defined in: common/decorations/types.ts:33

***

### rawLspDiagnostic?

> `optional` **rawLspDiagnostic?**: `unknown`

Defined in: common/decorations/types.ts:43

Preserved raw LSP Diagnostic payload for lossless `textDocument/codeAction` forwarding.

***

### relatedInformation?

> `optional` **relatedInformation?**: `unknown`[]

Defined in: common/decorations/types.ts:41

***

### severity

> **severity**: [`MarkerSeverity`](../type-aliases/MarkerSeverity.md)

Defined in: common/decorations/types.ts:32

***

### source?

> `optional` **source?**: `string`

Defined in: common/decorations/types.ts:38

***

### startColumn

> **startColumn**: `number`

Defined in: common/decorations/types.ts:35

***

### startLineNumber

> **startLineNumber**: `number`

Defined in: common/decorations/types.ts:34

***

### tags?

> `optional` **tags?**: [`MarkerTag`](../type-aliases/MarkerTag.md)[]

Defined in: common/decorations/types.ts:40
