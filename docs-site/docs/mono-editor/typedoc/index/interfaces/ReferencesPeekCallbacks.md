# Interface: ReferencesPeekCallbacks

Defined in: contrib/referencesPeek/ReferencesPeekView.ts:39

## Properties

### createPeekEditor

> **createPeekEditor**: (`container`, `model`) => `PeekCodeEditorLike`

Defined in: contrib/referencesPeek/ReferencesPeekView.ts:41

Factory that mounts a real live MonoEditor sharing the exact backing TextModel.

#### Parameters

##### container

`HTMLElement`

##### model

[`TextModel`](../classes/TextModel.md)

#### Returns

`PeekCodeEditorLike`

***

### onClose

> **onClose**: () => `void`

Defined in: contrib/referencesPeek/ReferencesPeekView.ts:45

Called when the user closes the peek view via the × button or Escape.

#### Returns

`void`

***

### onJumpMainEditor?

> `optional` **onJumpMainEditor?**: (`loc`) => `void`

Defined in: contrib/referencesPeek/ReferencesPeekView.ts:43

Optional double-click handler to navigate the main editor to a reference.

#### Parameters

##### loc

[`Location`](Location.md)

#### Returns

`void`
