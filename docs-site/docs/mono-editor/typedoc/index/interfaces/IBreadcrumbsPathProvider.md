# Interface: IBreadcrumbsPathProvider

Defined in: common/breadcrumbs/breadcrumbsTypes.ts:28

## Methods

### getPath()

> **getPath**(`uri`): readonly [`IBreadcrumbItem`](IBreadcrumbItem.md)[] \| `Promise`\<readonly [`IBreadcrumbItem`](IBreadcrumbItem.md)[]\>

Defined in: common/breadcrumbs/breadcrumbsTypes.ts:29

#### Parameters

##### uri

`string`

#### Returns

readonly [`IBreadcrumbItem`](IBreadcrumbItem.md)[] \| `Promise`\<readonly [`IBreadcrumbItem`](IBreadcrumbItem.md)[]\>

***

### getSiblings()

> **getSiblings**(`item`): readonly [`IBreadcrumbItem`](IBreadcrumbItem.md)[] \| `Promise`\<readonly [`IBreadcrumbItem`](IBreadcrumbItem.md)[]\>

Defined in: common/breadcrumbs/breadcrumbsTypes.ts:30

#### Parameters

##### item

[`IBreadcrumbItem`](IBreadcrumbItem.md)

#### Returns

readonly [`IBreadcrumbItem`](IBreadcrumbItem.md)[] \| `Promise`\<readonly [`IBreadcrumbItem`](IBreadcrumbItem.md)[]\>

***

### openItem()?

> `optional` **openItem**(`item`): `void` \| `Promise`\<`void`\>

Defined in: common/breadcrumbs/breadcrumbsTypes.ts:31

#### Parameters

##### item

[`IBreadcrumbItem`](IBreadcrumbItem.md)

#### Returns

`void` \| `Promise`\<`void`\>
