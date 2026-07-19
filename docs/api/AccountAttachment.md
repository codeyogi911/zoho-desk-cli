# AccountAttachment

Source: [`v1.0/AccountAttachment.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/AccountAttachment.json) @ `master`

### GET `/api/v1/accounts/{accountId}/attachments`

**List Account attachments**

This API lists the files attached to an account.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Secondary information related to the attachments. Value allowed is creator, which returns the details of users who added the attachments. |
| `limit` | query | no | — |
| `from` | query | no | — |
| `sortBy` | query | no | — |
| `accountId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/accounts/{accountId}/attachments`

**Create Account attachment**

This API attaches a file to an account.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `accountId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### DELETE `/api/v1/accounts/{accountId}/attachments/{attachmentId}`

**Delete Account attachment**

This API deletes an attachment from a account.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `accountId` | path | **yes** | — |
| `attachmentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

