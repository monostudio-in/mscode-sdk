# Interface: SignatureHelpProvider

Defined in: common/languages/providers/types.ts:242

## Properties

### signatureHelpRetriggerCharacters?

> `optional` **signatureHelpRetriggerCharacters?**: readonly `string`[]

Defined in: common/languages/providers/types.ts:244

***

### signatureHelpTriggerCharacters?

> `optional` **signatureHelpTriggerCharacters?**: readonly `string`[]

Defined in: common/languages/providers/types.ts:243

## Methods

### provideSignatureHelp()

> **provideSignatureHelp**(`model`, `position`, `token?`, `context?`): [`SignatureHelp`](SignatureHelp.md) \| [`SignatureHelpResult`](SignatureHelpResult.md) \| `Promise`\<[`SignatureHelp`](SignatureHelp.md) \| [`SignatureHelpResult`](SignatureHelpResult.md)\>

Defined in: common/languages/providers/types.ts:245

#### Parameters

##### model

`ModelLike`

##### position

###### column

`number`

###### lineNumber

`number`

##### token?

`CancellationToken`

##### context?

[`SignatureHelpContext`](SignatureHelpContext.md)

#### Returns

[`SignatureHelp`](SignatureHelp.md) \| [`SignatureHelpResult`](SignatureHelpResult.md) \| `Promise`\<[`SignatureHelp`](SignatureHelp.md) \| [`SignatureHelpResult`](SignatureHelpResult.md)\>
