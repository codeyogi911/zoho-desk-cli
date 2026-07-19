# ArticleAttachment

Source: [`v1.0/ArticleAttachment.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/ArticleAttachment.json) @ `master`

### POST `/api/v1/articles/{articleId}/translations/{locale}/dissociateAttachments`

**Dissociate attachments from translation**

This API removes the file attachments from a translation.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `articleId` | path | **yes** | — |
| `locale` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/articleAttachments`

**Upload attachments**

This API uploads files to your portal gallery.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `attachmentType` | query | **yes** | Attachment type. Allowed values @file@, @blob@ |
| `workspaceId` | query | **yes** | Workspace id to which the attachment should be uploaded |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/articles/{articleId}/translations/{locale}/attachments`

**Get attachments**

This API fetches the files attached to an article translation.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `limit` | query | no | Number of attachments to fetch |
| `from` | query | no | Index number starting from which the article attachments must be fetched. |
| `articleId` | path | **yes** | — |
| `locale` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/articles/{articleId}/translations/{locale}/attachments`

**Upload and associate attachments**

This API uploads the files to the gallery section and attaches them to an article translation

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `attachmentType` | query | **yes** | Attachment type. Allowed values @file@, @blob@ |
| `articleId` | path | **yes** | — |
| `locale` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/articles/{articleId}/translations/{locale}/associateAttachments`

**Attach files to translation**

This API attaches the files selected from the gallery to an article translation.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `articleId` | path | **yes** | — |
| `locale` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

