# Function: placeSuggestDocs()

> **placeSuggestDocs**(`input`): [`SuggestDocsPlacementResult`](../interfaces/SuggestDocsPlacementResult.md)

Defined in: common/util/suggestDocsPlacement.ts:86

Pure non-overlapping placement solver for the completion documentation popup.

Priority order (default `'auto'` / `'side'`):
 1. right of the completion list (only when comfortable width exists without heavy compression);
 2. above the cursor line (if there is room);
 3. below the completion list.

Guarantees the returned box never overlaps the completion list or caret line,
respects `POPUP_MAX_WIDTH_RATIO` (0.7 of host width), and shifts left before
shrinking when placing above/below.

## Parameters

### input

[`PlaceSuggestDocsInput`](../interfaces/PlaceSuggestDocsInput.md)

## Returns

[`SuggestDocsPlacementResult`](../interfaces/SuggestDocsPlacementResult.md)
