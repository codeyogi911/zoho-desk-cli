# ProductAttachment

Source: [`v1.0/ProductAttachment.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/ProductAttachment.json) @ `master`

### GET `/api/v1/products/{productId}/attachments`

**List all product attachments**

This API lists all attachments in a product.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | — |
| `limit` | query | no | — |
| `sortBy` | query | no | — |
| `from` | query | no | — |
| `productId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/products/{productId}/attachments`

**Create an product attachment**

This API attaches a file to a product.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `productId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### DELETE `/api/v1/products/{productId}/attachments/{attachmentId}`

**Delete an product attachment**

This API deletes an attachment from a product.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `productId` | path | **yes** | — |
| `attachmentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

