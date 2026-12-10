# Interface: ReferenceProvider

Defined in: common/languages/providers/types.ts:295

## Methods

### provideReferences()

> **provideReferences**(`model`, `position`, `context`, `token?`): [`Location`](Location.md)[] \| `Promise`\<[`Location`](Location.md)[]\>

Defined in: common/languages/providers/types.ts:296

#### Parameters

##### model

`ModelLike`

##### position

###### column

`number`

###### lineNumber

`number`

##### context

[`ReferenceContext`](ReferenceContext.md)

##### token?

`CancellationToken`

#### Returns

[`Location`](Location.md)[] \| `Promise`\<[`Location`](Location.md)[]\>
