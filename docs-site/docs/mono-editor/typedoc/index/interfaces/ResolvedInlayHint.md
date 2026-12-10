# Interface: ResolvedInlayHint

Defined in: common/virtualText/ghostTextTypes.ts:38

## Properties

### chipWidthPx

> `readonly` **chipWidthPx**: `number`

Defined in: common/virtualText/ghostTextTypes.ts:49

Precomputed pixel width of the rendered chip (excluding outer margins)

***

### column

> `readonly` **column**: `number`

Defined in: common/virtualText/ghostTextTypes.ts:41

1-based column before which this hint is rendered

***

### kind?

> `readonly` `optional` **kind?**: [`InlayHintKind`](../type-aliases/InlayHintKind.md)

Defined in: common/virtualText/ghostTextTypes.ts:44

***

### liftProgress?

> `readonly` `optional` **liftProgress?**: `number`

Defined in: common/virtualText/ghostTextTypes.ts:54

Bubble lift animation progress (0 = inline, 1 = fully lifted into floating bubble above caret).

***

### lineNumber

> `readonly` **lineNumber**: `number`

Defined in: common/virtualText/ghostTextTypes.ts:39

***

### marginLeftPx

> `readonly` **marginLeftPx**: `number`

Defined in: common/virtualText/ghostTextTypes.ts:52

***

### paddingLeft

> `readonly` **paddingLeft**: `boolean`

Defined in: common/virtualText/ghostTextTypes.ts:46

***

### paddingRight

> `readonly` **paddingRight**: `boolean`

Defined in: common/virtualText/ghostTextTypes.ts:47

***

### parts

> `readonly` **parts**: readonly [`InlayHintLabelPart`](InlayHintLabelPart.md)[]

Defined in: common/virtualText/ghostTextTypes.ts:43

***

### rawHint?

> `readonly` `optional` **rawHint?**: [`InlayHint`](InlayHint.md)

Defined in: common/virtualText/ghostTextTypes.ts:56

Original provider InlayHint reference for public onDidClickInlayHint events.

***

### text

> `readonly` **text**: `string`

Defined in: common/virtualText/ghostTextTypes.ts:42

***

### tooltip?

> `readonly` `optional` **tooltip?**: `string`

Defined in: common/virtualText/ghostTextTypes.ts:45

***

### totalAdvancePx

> `readonly` **totalAdvancePx**: `number`

Defined in: common/virtualText/ghostTextTypes.ts:51

Total horizontal pixel advance including outer padding margins (scales to 0 as liftProgress → 1)
