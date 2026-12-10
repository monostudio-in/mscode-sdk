# Function: detectLineColors()

> **detectLineColors**(`model`, `lineNumber`, `tokens`, `rules`, `extraProviderColors?`): [`ColorMatch`](../interfaces/ColorMatch.md)[]

Defined in: common/color/colorDecoratorRules.ts:116

Scan a single model line for color literals respecting the full ColorDecoratorRules
API (comments, strings, CSS vs JS, HTML `<style>`/`<script>`/`style="..."`, tagged templates,
format toggles, and custom predicates).

## Parameters

### model

`ColorModelLike`

### lineNumber

`number`

### tokens

readonly [`MonoToken`](../interfaces/MonoToken.md)[]

### rules

[`ColorDecoratorRules`](../interfaces/ColorDecoratorRules.md)

### extraProviderColors?

readonly [`ColorMatch`](../interfaces/ColorMatch.md)[]

## Returns

[`ColorMatch`](../interfaces/ColorMatch.md)[]
