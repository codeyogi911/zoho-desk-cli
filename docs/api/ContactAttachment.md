# ContactAttachment

Source: [`v1.0/ContactAttachment.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/ContactAttachment.json) @ `master`

### GET `/api/v1/contacts/{contactId}/attachments`

**List Contact Attachments**

This API lists the files attached to a contact.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | — |
| `limit` | query | no | — |
| `from` | query | no | — |
| `sortBy` | query | no | — |
| `contactId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/contacts/{contactId}/attachments`

**Create Contact Attachment**

This API attaches a file to a contact.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `contactId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### DELETE `/api/v1/contacts/{contactId}/attachments/{attachmentId}`

**Delete Contact attachment**

This API removes an attachment from a contact.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `contactId` | path | **yes** | — |
| `attachmentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

