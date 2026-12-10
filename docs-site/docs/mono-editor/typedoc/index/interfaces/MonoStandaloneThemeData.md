# Interface: MonoStandaloneThemeData

Defined in: platform/theme/types.ts:11

Monaco `IStandaloneThemeData`-like payload.
Expandable: new color keys / rules without breaking editors.

## Properties

### base

> **base**: [`MonoThemeBase`](../type-aliases/MonoThemeBase.md)

Defined in: platform/theme/types.ts:12

***

### colors?

> `optional` **colors?**: `Record`\<`string`, `string`\>

Defined in: platform/theme/types.ts:15

VS Code / Monaco color tokens (editor.background, …)

***

### inherit?

> `optional` **inherit?**: `boolean`

Defined in: platform/theme/types.ts:13

***

### rules?

> `optional` **rules?**: [`MonoThemeRule`](MonoThemeRule.md)[]

Defined in: platform/theme/types.ts:25

Monaco/TextMate-style rules (token scope → color).
Used to derive MonoTokenTheme when tokenColors absent.

***

### tokenColors?

> `optional` **tokenColors?**: [`MonoTokenTheme`](../type-aliases/MonoTokenTheme.md)

Defined in: platform/theme/types.ts:20

Direct canvas token palette (preferred).
If omitted, derived from `rules` / defaults.
