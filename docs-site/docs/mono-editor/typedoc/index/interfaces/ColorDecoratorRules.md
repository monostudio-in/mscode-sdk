# Interface: ColorDecoratorRules

Defined in: common/color/colorTypes.ts:59

## Extends

- [`ColorScopeRule`](ColorScopeRule.md)

## Properties

### allowInComments?

> `optional` **allowInComments?**: `boolean`

Defined in: common/color/colorTypes.ts:35

Allow color bullets inside comments (default: false).

#### Inherited from

[`ColorScopeRule`](ColorScopeRule.md).[`allowInComments`](ColorScopeRule.md#allowincomments)

***

### context?

> `optional` **context?**: [`ColorContextMode`](../type-aliases/ColorContextMode.md)

Defined in: common/color/colorTypes.ts:37

Where color literals are allowed ('auto' | 'stringsOnly' | 'outsideStrings' | 'all').

#### Inherited from

[`ColorScopeRule`](ColorScopeRule.md).[`context`](ColorScopeRule.md#context)

***

### customRule?

> `optional` **customRule?**: (`ctx`) => `boolean`

Defined in: common/color/colorTypes.ts:69

#### Parameters

##### ctx

[`ColorRuleContext`](ColorRuleContext.md)

#### Returns

`boolean`

***

### embeddedScopes?

> `optional` **embeddedScopes?**: `object`

Defined in: common/color/colorTypes.ts:60

#### attributes?

> `optional` **attributes?**: `Record`\<`string`, [`ColorScopeRule`](ColorScopeRule.md)\>

#### scriptTag?

> `optional` **scriptTag?**: [`ColorScopeRule`](ColorScopeRule.md)

#### styleAttribute?

> `optional` **styleAttribute?**: [`ColorScopeRule`](ColorScopeRule.md)

#### styleTag?

> `optional` **styleTag?**: [`ColorScopeRule`](ColorScopeRule.md)

#### taggedTemplates?

> `optional` **taggedTemplates?**: `Record`\<`string`, [`ColorScopeRule`](ColorScopeRule.md)\>

#### tags?

> `optional` **tags?**: `Record`\<`string`, [`ColorScopeRule`](ColorScopeRule.md)\>

***

### enabled?

> `optional` **enabled?**: `boolean`

Defined in: common/color/colorTypes.ts:33

Enable or disable color bullets in this scope/language.

#### Inherited from

[`ColorScopeRule`](ColorScopeRule.md).[`enabled`](ColorScopeRule.md#enabled)

***

### formats?

> `optional` **formats?**: [`ColorFormatOptions`](ColorFormatOptions.md)

Defined in: common/color/colorTypes.ts:39

Which color literal formats are recognized.

#### Inherited from

[`ColorScopeRule`](ColorScopeRule.md).[`formats`](ColorScopeRule.md#formats)

***

### languageOverrides?

> `optional` **languageOverrides?**: `Record`\<`string`, [`ColorScopeRule`](ColorScopeRule.md)\>

Defined in: common/color/colorTypes.ts:68
