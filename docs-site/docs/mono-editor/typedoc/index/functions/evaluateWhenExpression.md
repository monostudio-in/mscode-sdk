# Function: evaluateWhenExpression()

> **evaluateWhenExpression**(`expr`, `getValue`): `boolean`

Defined in: platform/commands/whenExpr.ts:58

Evaluates a Monaco-compatible `when` boolean expression with full support for
`&&`, `||`, `!`, `==`, `!=`, string/boolean/number literals, and nested parentheses.

## Parameters

### expr

`string`

### getValue

(`key`) => `MonoContextKeyValue`

## Returns

`boolean`
