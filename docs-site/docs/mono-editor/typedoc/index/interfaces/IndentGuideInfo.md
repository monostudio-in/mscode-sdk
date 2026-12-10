# Interface: IndentGuideInfo

Defined in: common/editOperations/CodeFeatures.ts:17

## Properties

### activeEndLine

> **activeEndLine**: `number`

Defined in: common/editOperations/CodeFeatures.ts:24

***

### activeLevel

> **activeLevel**: `number`

Defined in: common/editOperations/CodeFeatures.ts:21

1-based indent guide index (1, 2, ...) of the active scope around caretLine, or 0 if none.

***

### activeStartLine

> **activeStartLine**: `number`

Defined in: common/editOperations/CodeFeatures.ts:23

Inclusive model line span `[startLine, endLine]` of the active indent scope.

***

### levels

> **levels**: `Map`\<`number`, `number`\>

Defined in: common/editOperations/CodeFeatures.ts:19

Leading indent columns (in spaces) for each visible line in the requested range.
