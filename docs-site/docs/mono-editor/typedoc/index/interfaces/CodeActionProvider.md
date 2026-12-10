# Interface: CodeActionProvider

Defined in: common/languages/providers/types.ts:318

## Methods

### provideCodeActions()

> **provideCodeActions**(`model`, `range`, `context`, `token?`): [`CodeActionList`](CodeActionList.md) \| [`CodeAction`](CodeAction.md)[] \| `Promise`\<[`CodeActionList`](CodeActionList.md) \| [`CodeAction`](CodeAction.md)[]\>

Defined in: common/languages/providers/types.ts:319

#### Parameters

##### model

`ModelLike`

##### range

`IRange`

##### context

[`CodeActionContext`](CodeActionContext.md)

##### token?

`CancellationToken`

#### Returns

[`CodeActionList`](CodeActionList.md) \| [`CodeAction`](CodeAction.md)[] \| `Promise`\<[`CodeActionList`](CodeActionList.md) \| [`CodeAction`](CodeAction.md)[]\>

***

### resolveCodeAction()?

> `optional` **resolveCodeAction**(`codeAction`, `token?`): [`CodeAction`](CodeAction.md) \| `Promise`\<[`CodeAction`](CodeAction.md)\>

Defined in: common/languages/providers/types.ts:330

#### Parameters

##### codeAction

[`CodeAction`](CodeAction.md)

##### token?

`CancellationToken`

#### Returns

[`CodeAction`](CodeAction.md) \| `Promise`\<[`CodeAction`](CodeAction.md)\>
