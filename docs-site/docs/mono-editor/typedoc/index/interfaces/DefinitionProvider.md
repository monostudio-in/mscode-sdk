# Interface: DefinitionProvider

Defined in: common/languages/providers/types.ts:281

## Methods

### provideDefinition()

> **provideDefinition**(`model`, `position`, `token?`): [`Location`](Location.md) \| [`Location`](Location.md)[] \| [`LocationLink`](LocationLink.md)[] \| `Promise`\<[`Location`](Location.md) \| [`Location`](Location.md)[] \| [`LocationLink`](LocationLink.md)[]\>

Defined in: common/languages/providers/types.ts:282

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

#### Returns

[`Location`](Location.md) \| [`Location`](Location.md)[] \| [`LocationLink`](LocationLink.md)[] \| `Promise`\<[`Location`](Location.md) \| [`Location`](Location.md)[] \| [`LocationLink`](LocationLink.md)[]\>
