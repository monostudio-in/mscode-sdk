# Interface: RenameProvider

Defined in: common/languages/providers/types.ts:304

## Methods

### provideRenameEdits()

> **provideRenameEdits**(`model`, `position`, `newName`, `token?`): [`WorkspaceEdit`](WorkspaceEdit.md) \| `Promise`\<[`WorkspaceEdit`](WorkspaceEdit.md)\>

Defined in: common/languages/providers/types.ts:305

#### Parameters

##### model

`ModelLike`

##### position

###### column

`number`

###### lineNumber

`number`

##### newName

`string`

##### token?

`CancellationToken`

#### Returns

[`WorkspaceEdit`](WorkspaceEdit.md) \| `Promise`\<[`WorkspaceEdit`](WorkspaceEdit.md)\>

***

### resolveRenameLocation()?

> `optional` **resolveRenameLocation**(`model`, `position`, `token?`): [`RenameLocation`](RenameLocation.md) \| `Promise`\<[`RenameLocation`](RenameLocation.md)\>

Defined in: common/languages/providers/types.ts:311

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

[`RenameLocation`](RenameLocation.md) \| `Promise`\<[`RenameLocation`](RenameLocation.md)\>
