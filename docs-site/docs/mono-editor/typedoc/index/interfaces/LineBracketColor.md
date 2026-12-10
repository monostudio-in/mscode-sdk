# Interface: LineBracketColor

Defined in: common/brackets/bracketColorizerTypes.ts:37

## Properties

### column

> `readonly` **column**: `number`

Defined in: common/brackets/bracketColorizerTypes.ts:39

0-based character column on the line.

***

### level

> `readonly` **level**: `number`

Defined in: common/brackets/bracketColorizerTypes.ts:41

0-based nesting color level (`0 .. maxLevels - 1`), or `-1` when `unexpected` is true.

***

### unexpected

> `readonly` **unexpected**: `boolean`

Defined in: common/brackets/bracketColorizerTypes.ts:43

True when this closing bracket does not match any open bracket on the stack.
