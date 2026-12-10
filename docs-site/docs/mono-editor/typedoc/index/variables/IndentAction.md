# Variable: IndentAction

> `const` **IndentAction**: `object`

Defined in: common/core/enums.ts:25

On-Enter indentation action (matches Monaco languages.IndentAction).

## Type Declaration

### Indent

> `readonly` **Indent**: `1` = `1`

Insert new line and indent once (relative to the previous line's indentation).

### IndentOutdent

> `readonly` **IndentOutdent**: `2` = `2`

Insert two new lines: first indented once, second keeping previous indentation.

### None

> `readonly` **None**: `0` = `0`

Insert new line and copy the previous line's indentation.

### Outdent

> `readonly` **Outdent**: `3` = `3`

Insert new line and outdent once (relative to the previous line's indentation).
