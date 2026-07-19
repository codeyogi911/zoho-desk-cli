# Product

Source: [`v1.0/Product.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/Product.json) @ `master`

### GET `/api/v1/products/{productId}`

**Get product**

This API fetches a single product from your helpdesk.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Key that fetches secondary information related to the product. Values allowed are: @departments@ and @owner@. You can pass multiple values b |
| `productId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/products/{productId}`

**Update product**

This API updates details of a product in your help desk portal.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `productId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `cf` | object (nullable) | no | — |
| `customFields` | object (nullable) | no | — |
| `description` | string (nullable) | no | maxLength 65535 |
| `ownerId` | string\|integer (nullable) | no | — |
| `productCategory` | string (nullable) | no | — |
| `manufacturer` | string (nullable) | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/products`

**List Products**

This API lists a specific number of products from your help desk portal, based on the limit defined. (Note: The departmentIds key will soon be deprecated and not included in API responses.)

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Secondary information related to the contact.Value supported is @owner@. |
| `viewId` | query | **yes** | Custom view Id |
| `departmentId` | query | no | ID of the department from which the products count must be computed. If you want to count of the products configured in all accessible depar |
| `limit` | query | no | No. of products to fetch |
| `from` | query | no | Index number, starting from which the products must be fetched |
| `sortBy` | query | no | Sort by a specific attribute : @productName@, @productCode@, @unitPrice@, @createdTime@ or @modifiedTime@. The default sorting order is asce |
| `ownerId` | query | no | Displays the number of products of only a particular owner |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/products`

**Create product**

This API adds a product to your helpdesk.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `cf` | object (nullable) | no | — |
| `customFields` | object (nullable) | no | — |
| `description` | string (nullable) | no | maxLength 65535 |
| `ownerId` | string\|integer (nullable) | no | — |
| `productCategory` | string (nullable) | no | — |
| `manufacturer` | string (nullable) | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/products/moveToTrash`

**Move Products to trash**

This API moves products to the Recycle Bin of your help desk portal.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `productIds` | array (nullable) | **yes** | — |
| `departmentId` | string\|integer (nullable) | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/products/{productId}/associateAccounts`

**Associate accounts with a product**

This API associates accounts with a product. Only a maximum of 10 accounts can be associated with a product through a single API request.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `productId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `ids` | array (nullable) | **yes** | — |
| `associate` | boolean (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/products/{productId}/associateContacts`

**Associate contacts with a product**

This API associates contacts with a product. Only a maximum of 10 contacts can be associated with a product through a single API request.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `productId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `ids` | array (nullable) | **yes** | — |
| `associate` | boolean (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/products/searchDuplicates`

**Search for duplicate records**

This API searches for duplicate records of a product.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `limit` | query | no | No. of products to fetch |
| `from` | query | no | Index number, starting from which the products must be fetched |
| `productName` | query | **yes** | Name of the product, used as the keyword for the search |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/accounts/{accountId}/products`

**List products by account**

This API lists products associated for a specific account.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `departmentId` | query | no | ID of the department from which the products count must be computed. If you want to count of the products configured in all accessible depar |
| `limit` | query | no | No. of products to fetch |
| `from` | query | no | Index number, starting from which the products must be fetched |
| `accountId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/contacts/{contactId}/products`

**List products by contact**

This API lists products associated for a specific contact.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `departmentId` | query | no | ID of the department from which the products count must be computed. If you want to count of the products configured in all accessible depar |
| `limit` | query | no | No. of products to fetch |
| `from` | query | no | Index number, starting from which the products must be fetched |
| `contactId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

