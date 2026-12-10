# Interface: PopupHorizontalInput

Defined in: common/util/popupPlacement.ts:9

Horizontal popup placement shared by hover and signature-help widgets (pure, no DOM).

Priority (VS Code behaviour):
 1. keep the natural (unconstrained) width;
 2. if it overflows the right edge, shift left (down to `margin`);
 3. only when the popup cannot fit even at `margin`, shrink its width to the room available.

## Properties

### anchorX

> **anchorX**: `number`

Defined in: common/util/popupPlacement.ts:11

Preferred left edge (usually the anchor x).

***

### hostWidth

> **hostWidth**: `number`

Defined in: common/util/popupPlacement.ts:14

***

### margin?

> `optional` **margin?**: `number`

Defined in: common/util/popupPlacement.ts:16

Gap kept to both host edges. Default 6.

***

### naturalWidth

> **naturalWidth**: `number`

Defined in: common/util/popupPlacement.ts:13

Width the popup wants when nothing constrains it (already capped by its own max-width).
