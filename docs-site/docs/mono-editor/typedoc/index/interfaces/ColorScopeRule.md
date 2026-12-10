# Interface: ColorScopeRule

Defined in: common/color/colorTypes.ts:31

## Extended by

- [`ColorDecoratorRules`](ColorDecoratorRules.md)

## Properties

### allowInComments?

> `optional` **allowInComments?**: `boolean`

Defined in: common/color/colorTypes.ts:35

Allow color bullets inside comments (default: false).

***

### context?

> `optional` **context?**: [`ColorContextMode`](../type-aliases/ColorContextMode.md)

Defined in: common/color/colorTypes.ts:37

Where color literals are allowed ('auto' | 'stringsOnly' | 'outsideStrings' | 'all').

***

### enabled?

> `optional` **enabled?**: `boolean`

Defined in: common/color/colorTypes.ts:33

Enable or disable color bullets in this scope/language.

***

### formats?

> `optional` **formats?**: [`ColorFormatOptions`](ColorFormatOptions.md)

Defined in: common/color/colorTypes.ts:39

Which color literal formats are recognized.
