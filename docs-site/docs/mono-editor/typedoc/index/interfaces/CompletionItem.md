# Interface: CompletionItem

Defined in: common/languages/providers/types.ts:53

## Properties

### additionalTextEdits?

> `optional` **additionalTextEdits?**: [`TextEdit`](TextEdit.md)[]

Defined in: common/languages/providers/types.ts:65

***

### command?

> `optional` **command?**: `object`

Defined in: common/languages/providers/types.ts:68

Run after the item is accepted (e.g. `editor.action.triggerSuggest` to open value suggestions).

#### arguments?

> `optional` **arguments?**: `unknown`[]

#### id

> **id**: `string`

#### title?

> `optional` **title?**: `string`

***

### commitCharacters?

> `optional` **commitCharacters?**: `string`[]

Defined in: common/languages/providers/types.ts:64

***

### detail?

> `optional` **detail?**: `string`

Defined in: common/languages/providers/types.ts:56

***

### documentation?

> `optional` **documentation?**: `string` \| [`IMarkdownString`](IMarkdownString.md)

Defined in: common/languages/providers/types.ts:57

***

### filterText?

> `optional` **filterText?**: `string`

Defined in: common/languages/providers/types.ts:61

***

### insertText?

> `optional` **insertText?**: `string`

Defined in: common/languages/providers/types.ts:58

***

### insertTextRules?

> `optional` **insertTextRules?**: `number`

Defined in: common/languages/providers/types.ts:59

***

### kind?

> `optional` **kind?**: `number`

Defined in: common/languages/providers/types.ts:55

***

### label

> **label**: `string` \| `CompletionItemLabel`

Defined in: common/languages/providers/types.ts:54

***

### preselect?

> `optional` **preselect?**: `boolean`

Defined in: common/languages/providers/types.ts:63

***

### range?

> `optional` **range?**: `IRange`

Defined in: common/languages/providers/types.ts:62

***

### sortText?

> `optional` **sortText?**: `string`

Defined in: common/languages/providers/types.ts:60

***

### textEdit?

> `optional` **textEdit?**: `object`

Defined in: common/languages/providers/types.ts:66

#### range

> **range**: `IRange`

#### text

> **text**: `string`
