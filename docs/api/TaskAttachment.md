# TaskAttachment

Source: [`v1.0/TaskAttachment.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/TaskAttachment.json) @ `master`

### GET `/api/v1/tasks/{taskId}/attachments`

**List Task attachments**

This API lists the files attached to a task.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | — |
| `limit` | query | no | — |
| `from` | query | no | — |
| `sortBy` | query | no | — |
| `taskId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/tasks/{taskId}/attachments`

**Create Task attachment**

This API attaches a file to a task

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `taskId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### DELETE `/api/v1/tasks/{taskId}/attachments/{attachmentId}`

**Delete Task attachment**

This API removes an attachment from a task.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `attachmentId` | path | **yes** | — |
| `taskId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

