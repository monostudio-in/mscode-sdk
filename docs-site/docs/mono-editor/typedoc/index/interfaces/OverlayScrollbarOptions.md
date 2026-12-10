# Interface: OverlayScrollbarOptions

Defined in: browser/view/viewParts/OverlayScrollbar.ts:3

## Properties

### fadeDelayMs?

> `optional` **fadeDelayMs?**: `number`

Defined in: browser/view/viewParts/OverlayScrollbar.ts:25

Idle delay in ms before fading/hiding after scrolling stops. Default 900.

***

### hideHorizontalOnScrollEnd?

> `optional` **hideHorizontalOnScrollEnd?**: `boolean`

Defined in: browser/view/viewParts/OverlayScrollbar.ts:15

Completely hide the horizontal scrollbar (`opacity: 0`, non-blocking) after scrolling stops
when `horizontal === 'auto'`. Set to `false` to keep a dimmed idle thumb. Default `true`.

***

### hideVerticalOnScrollEnd?

> `optional` **hideVerticalOnScrollEnd?**: `boolean`

Defined in: browser/view/viewParts/OverlayScrollbar.ts:10

Completely hide the vertical scrollbar (`opacity: 0`, non-blocking) after scrolling stops
when `vertical === 'auto'`. Set to `false` to keep a dimmed idle thumb. Default `true`.

***

### horizontal?

> `optional` **horizontal?**: [`ScrollbarVisibility`](../type-aliases/ScrollbarVisibility.md)

Defined in: browser/view/viewParts/OverlayScrollbar.ts:5

***

### horizontalScrollbarSize?

> `optional` **horizontalScrollbarSize?**: `number`

Defined in: browser/view/viewParts/OverlayScrollbar.ts:19

Horizontal scrollbar track height in CSS px. Default 10.

***

### horizontalThumbWidth?

> `optional` **horizontalThumbWidth?**: `number`

Defined in: browser/view/viewParts/OverlayScrollbar.ts:23

Fixed horizontal scrollbar thumb width in CSS px (0 = auto proportional). Default 0.

***

### vertical?

> `optional` **vertical?**: [`ScrollbarVisibility`](../type-aliases/ScrollbarVisibility.md)

Defined in: browser/view/viewParts/OverlayScrollbar.ts:4

***

### verticalMinLines?

> `optional` **verticalMinLines?**: `number`

Defined in: browser/view/viewParts/OverlayScrollbar.ts:27

Hide vertical scrollbar when lineCount is strictly under this value (0 = disabled). Default 0.

***

### verticalScrollbarSize?

> `optional` **verticalScrollbarSize?**: `number`

Defined in: browser/view/viewParts/OverlayScrollbar.ts:17

Vertical scrollbar track width in CSS px. Default 10.

***

### verticalThumbHeight?

> `optional` **verticalThumbHeight?**: `number`

Defined in: browser/view/viewParts/OverlayScrollbar.ts:21

Fixed vertical scrollbar thumb height in CSS px (0 = auto proportional). Default 0.
