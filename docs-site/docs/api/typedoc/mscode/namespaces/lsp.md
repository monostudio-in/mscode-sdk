# lsp

## Functions

### registerServer()

> **registerServer**(`languages`, `config`): [`Disposable`](../index.md#disposable)

Defined in: modules/lsp/lsp.d.ts:38

#### Parameters

##### languages

`string`[]

##### config

[`LspServerConfig`](../index.md#lspserverconfig)

#### Returns

[`Disposable`](../index.md#disposable)

***

### startServer()

> **startServer**(`language`): `Promise`\<`number` \| `null`\>

Defined in: modules/lsp/lsp.d.ts:40

#### Parameters

##### language

`string`

#### Returns

`Promise`\<`number` \| `null`\>

***

### stopServer()

> **stopServer**(`language?`): `void`

Defined in: modules/lsp/lsp.d.ts:41

#### Parameters

##### language?

`string`

#### Returns

`void`

***

### unregisterServer()

> **unregisterServer**(`languages`): `void`

Defined in: modules/lsp/lsp.d.ts:39

#### Parameters

##### languages

`string`[]

#### Returns

`void`
