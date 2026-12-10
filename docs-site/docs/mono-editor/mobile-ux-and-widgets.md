---
title: Mobile UX, Scrollbars, Minimap & Widgets
description: Touch gestures, Mobile Quick Keys, OverlayScrollbar, MinimapController, built-in widgets, placement math, and 26 editor contributions.
---

# Mobile UX, Scrollbars, Minimap & Widgets

Mono Editor is engineered mobile-first while retaining full desktop parity. Every widget, scrollbar, popup placer, and touch handler works natively with both finger gestures and mouse/keyboard events.

---

## Touch UX & Mobile Quick Keys

- **Touch Gestures & Selection Teardrops:** Built-in inertia fling scrolling, cursor & dual selection teardrop handles that keep floating toolbars above/below the finger, and soft-keyboard (`visualViewport`) safe-area clamping.
- **Pinch-to-Zoom:** Enabled via `pinchZoom: true` to smoothly scale `fontSize` across multi-touch pinch gestures.
- **Mobile Quick Keys Accessory Bar:** Configured via `mobileQuickKeys` ([`MonoMobileQuickKeysOptions`](./typedoc/index/interfaces/MonoMobileQuickKeysOptions.md)): toggle with `boolean` or supply custom `keys: readonly { label: string; insert?: string; command?: string }[]`.

---

## Scrollbars (`OverlayScrollbar`) & Code Minimap (`MinimapController`)

### `OverlayScrollbar`

[`OverlayScrollbar`](./typedoc/index/classes/OverlayScrollbar.md) renders non-focus-stealing vertical and horizontal overlay scrollbars plus an **overview ruler** displaying diagnostic severity ticks and find match ticks.

- Options ([`OverlayScrollbarOptions`](./typedoc/index/interfaces/OverlayScrollbarOptions.md)): `vertical`, `horizontal` ([`ScrollbarVisibility`](./typedoc/index/type-aliases/ScrollbarVisibility.md): `'auto' | 'visible' | 'hidden'`), `hideVerticalOnScrollEnd`, `hideHorizontalOnScrollEnd`, `verticalScrollbarSize`, `horizontalScrollbarSize`, `verticalThumbHeight`, `horizontalThumbWidth`, `fadeDelayMs`, `verticalMinLines`
- Types: [`ScrollbarState`](./typedoc/index/interfaces/ScrollbarState.md), [`OverviewTick`](./typedoc/index/interfaces/OverviewTick.md)

### `MinimapController`

[`MinimapController`](./typedoc/index/classes/MinimapController.md) renders a high-DPI canvas overview of tokenized code, active selection, find matches, and diagnostics with draggable slider scrolling.

- Options ([`MonoMinimapOptions`](./typedoc/index/interfaces/MonoMinimapOptions.md), defaults [`DEFAULT_MINIMAP_OPTIONS`](./typedoc/index/variables/DEFAULT_MINIMAP_OPTIONS.md)): `enabled` (`false`), `side` (`'right' | 'left'`), `maxColumn` (`100`), `renderCharacters` (`true`), `showSlider` (`'always' | 'mouseover'`), `scale` (`1..2`)
- Decorations: [`MinimapDecorations`](./typedoc/index/interfaces/MinimapDecorations.md) (`findMatches`, `diagnostics`)

---

## Built-in Floating Widgets & Renderers

Mono Editor exports its widget classes and DOM helpers for hosts embedding or extending editor UI:

| Symbol | Role |
| :--- | :--- |
| [`ReferencesPeekWidget`](./typedoc/index/classes/ReferencesPeekWidget.md) / [`ReferencesPeekView`](./typedoc/index/classes/ReferencesPeekView.md) | Inline references peek panel with live embedded editor preview ([`PeekReferenceItem`](./typedoc/index/interfaces/PeekReferenceItem.md), [`ReferencesPeekCallbacks`](./typedoc/index/interfaces/ReferencesPeekCallbacks.md)) |
| [`SignatureHelpController`](./typedoc/index/classes/SignatureHelpController.md) / [`SignatureHelpWidget`](./typedoc/index/classes/SignatureHelpWidget.md) | Parameter hints popup with overload cycling |
| [`InlineRenameWidget`](./typedoc/index/classes/InlineRenameWidget.md) | Anchored inline symbol rename input |
| [`CodeActionLightbulbWidget`](./typedoc/index/classes/CodeActionLightbulbWidget.md) | Context-aware quick-fix lightbulb gutter/cursor trigger |
| [`renderMarkdownToDom`](./typedoc/index/functions/renderMarkdownToDom.md) | Safe DOM builder for Hover / Suggest / Signature docs (no raw `innerHTML`) |
| [`renderHighlightedCodeToDom`](./typedoc/index/functions/renderHighlightedCodeToDom.md) | Token-highlighted DOM renderer for inline hover code blocks |

---

## Geometry, Hit-Testing & Popup Placement Solvers

### Row Geometry & Canvas Hit Types

- [`createRowGeometry`](./typedoc/index/functions/createRowGeometry.md) -> [`RowGeometry`](./typedoc/index/interfaces/RowGeometry.md): maps between visual rows, CodeLens view zones, and document Y coordinates
- Hit records: [`ColorHit`](./typedoc/index/interfaces/ColorHit.md), [`InlayHintHit`](./typedoc/index/interfaces/InlayHintHit.md), [`LinkHit`](./typedoc/index/interfaces/LinkHit.md)

### Placement & Trigger Helpers

- [`placePopupHorizontal`](./typedoc/index/functions/placePopupHorizontal.md) ([`PopupHorizontalInput`](./typedoc/index/interfaces/PopupHorizontalInput.md) -> [`PopupHorizontalResult`](./typedoc/index/interfaces/PopupHorizontalResult.md)), [`capPopupMaxWidth`](./typedoc/index/functions/capPopupMaxWidth.md), [`POPUP_MAX_WIDTH_RATIO`](./typedoc/index/variables/POPUP_MAX_WIDTH_RATIO.md) (`0.7`)
- [`placeSuggestDocs`](./typedoc/index/functions/placeSuggestDocs.md) ([`PlaceSuggestDocsInput`](./typedoc/index/interfaces/PlaceSuggestDocsInput.md) -> [`SuggestDocsPlacementResult`](./typedoc/index/interfaces/SuggestDocsPlacementResult.md)), [`computeDocsPlacement`](./typedoc/index/functions/computeDocsPlacement.md), [`SuggestDocsBoxRect`](./typedoc/index/interfaces/SuggestDocsBoxRect.md), [`SuggestDocsCaretBand`](./typedoc/index/interfaces/SuggestDocsCaretBand.md)
- [`computeSignaturePlacement`](./typedoc/index/functions/computeSignaturePlacement.md)
- [`computeMenuSafeArea`](./typedoc/index/functions/computeMenuSafeArea.md), [`computeMenuPlacement`](./typedoc/index/functions/computeMenuPlacement.md), [`computeCascadeTiming`](./typedoc/index/functions/computeCascadeTiming.md)
- [`markersAtPosition`](./typedoc/index/functions/markersAtPosition.md), [`resolveHoverAndDiagnosticsTriggers`](./typedoc/index/functions/resolveHoverAndDiagnosticsTriggers.md)

---

## Contributions Lifecycle (`IEditorContribution`)

Every self-contained editor subsystem implements [`IEditorContribution`](./typedoc/index/interfaces/IEditorContribution.md) (`id`, `dispose()`, plus optional lifecycle hooks `onModelChange`, `onModelContentChange`, `onInputChange`, `onCursorChange`, `onScroll`, `onScrollEnd`, `onPointerInteract`, `onThemeChange`, `onOptionsChange`, `onMarkersChange`, `onOutsidePointerDown`, `onPaint`, `onLayout`, `onKeyDown`, `shouldAllowWheelTarget`, `onColorSwatchClick`, `onInlayHintClick`, `onLinkClick`, `onFoldToggle`, `onPointerTapMeta`, `onHandleTapMeta`).

At boot, `MonoEditor` automatically registers and runs **26 built-in contributions** in exact Escape/keydown priority order:

1. `QuickNav` · 2. `ColorDecorator` · 3. `ReferencesPeek` · 4. `Definition` · 5. `CodeAction` · 6. `Suggest` · 7. `SignatureHelp` · 8. `InlineSuggest` · 9. `Find` · 10. `Hover` · 11. `ContextMenu` · 12. `Folding` · 13. `MultiCursor` · 14. `Format` · 15. `Rename` · 16. `InlayHints` · 17. `SemanticTokens` · 18. `DocumentHighlight` · 19. `DocumentSymbols` · 20. `Links` · 21. `SelectionRange` · 22. `PasteEdit` · 23. `LinkedEditing` · 24. `CodeLens` · 25. `MobileAccessory` · 26. `Breadcrumbs`
