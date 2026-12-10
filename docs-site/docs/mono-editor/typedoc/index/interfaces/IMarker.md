# Interface: IMarker

Defined in: common/decorations/types.ts:46

## Extends

- [`IMarkerData`](IMarkerData.md)

## Properties

### code?

> `optional` **code?**: `string` \| \{ `target?`: `string`; `value`: `string`; \}

Defined in: common/decorations/types.ts:39

#### Inherited from

[`IMarkerData`](IMarkerData.md).[`code`](IMarkerData.md#code)

***

### endColumn

> **endColumn**: `number`

Defined in: common/decorations/types.ts:37

#### Inherited from

[`IMarkerData`](IMarkerData.md).[`endColumn`](IMarkerData.md#endcolumn)

***

### endLineNumber

> **endLineNumber**: `number`

Defined in: common/decorations/types.ts:36

#### Inherited from

[`IMarkerData`](IMarkerData.md).[`endLineNumber`](IMarkerData.md#endlinenumber)

***

### message

> **message**: `string`

Defined in: common/decorations/types.ts:33

#### Inherited from

[`IMarkerData`](IMarkerData.md).[`message`](IMarkerData.md#message)

***

### owner

> **owner**: `string`

Defined in: common/decorations/types.ts:47

***

### rawLspDiagnostic?

> `optional` **rawLspDiagnostic?**: `unknown`

Defined in: common/decorations/types.ts:43

Preserved raw LSP Diagnostic payload for lossless `textDocument/codeAction` forwarding.

#### Inherited from

[`IMarkerData`](IMarkerData.md).[`rawLspDiagnostic`](IMarkerData.md#rawlspdiagnostic)

***

### relatedInformation?

> `optional` **relatedInformation?**: `unknown`[]

Defined in: common/decorations/types.ts:41

#### Inherited from

[`IMarkerData`](IMarkerData.md).[`relatedInformation`](IMarkerData.md#relatedinformation)

***

### resource?

> `optional` **resource?**: `string` \| [`Uri`](../classes/Uri.md)

Defined in: common/decorations/types.ts:48

***

### severity

> **severity**: [`MarkerSeverity`](../type-aliases/MarkerSeverity.md)

Defined in: common/decorations/types.ts:32

#### Inherited from

[`IMarkerData`](IMarkerData.md).[`severity`](IMarkerData.md#severity)

***

### source?

> `optional` **source?**: `string`

Defined in: common/decorations/types.ts:38

#### Inherited from

[`IMarkerData`](IMarkerData.md).[`source`](IMarkerData.md#source)

***

### startColumn

> **startColumn**: `number`

Defined in: common/decorations/types.ts:35

#### Inherited from

[`IMarkerData`](IMarkerData.md).[`startColumn`](IMarkerData.md#startcolumn)

***

### startLineNumber

> **startLineNumber**: `number`

Defined in: common/decorations/types.ts:34

#### Inherited from

[`IMarkerData`](IMarkerData.md).[`startLineNumber`](IMarkerData.md#startlinenumber)

***

### tags?

> `optional` **tags?**: [`MarkerTag`](../type-aliases/MarkerTag.md)[]

Defined in: common/decorations/types.ts:40

#### Inherited from

[`IMarkerData`](IMarkerData.md).[`tags`](IMarkerData.md#tags)
