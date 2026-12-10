# Interface: IGutterDiffHunk

Defined in: common/diff/unifiedPatch.ts:5

## Properties

### anchorLineNumber

> `readonly` **anchorLineNumber**: `number`

Defined in: common/diff/unifiedPatch.ts:13

1-based anchor line in the modified buffer where the indicator/widget anchors.

***

### deleteEdge?

> `readonly` `optional` **deleteEdge?**: `"top"` \| `"bottom"`

Defined in: common/diff/unifiedPatch.ts:15

For pure deletions, whether the indicator sits at the top edge (line 1) or bottom edge of anchorLineNumber.

***

### index

> `readonly` **index**: `number`

Defined in: common/diff/unifiedPatch.ts:6

***

### kind

> `readonly` **kind**: [`DiffHunkKind`](../type-aliases/DiffHunkKind.md)

Defined in: common/diff/unifiedPatch.ts:7

***

### modifiedEndLineNumber

> `readonly` **modifiedEndLineNumber**: `number`

Defined in: common/diff/unifiedPatch.ts:11

***

### modifiedLines

> `readonly` **modifiedLines**: readonly `string`[]

Defined in: common/diff/unifiedPatch.ts:17

***

### modifiedStartLineNumber

> `readonly` **modifiedStartLineNumber**: `number`

Defined in: common/diff/unifiedPatch.ts:10

***

### originalEndLineNumber

> `readonly` **originalEndLineNumber**: `number`

Defined in: common/diff/unifiedPatch.ts:9

***

### originalLines

> `readonly` **originalLines**: readonly `string`[]

Defined in: common/diff/unifiedPatch.ts:16

***

### originalStartLineNumber

> `readonly` **originalStartLineNumber**: `number`

Defined in: common/diff/unifiedPatch.ts:8
