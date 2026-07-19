# TicketAttachment

Source: [`v1.0/TicketAttachment.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/TicketAttachment.json) @ `master`

### GET `/api/v1/tickets/{ticketId}/attachments`

**List ticket attachments**

This API lists the files attached to a ticket.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | SSecondary information related to the comments The allowed values are mentions and plainText. In the API request, you can pass mention, plai |
| `limit` | query | no | Number of comments to fetch |
| `isPublic` | query | no | — |
| `from` | query | no | Index number starting from which the comments must be fetched |
| `sortBy` | query | no | Sort by the commentedTime attribute. The default sorting order is ascending. A - prefix denotes descending order of sorting |
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/tickets/{ticketId}/attachments`

**Create Ticket attachment**

This API attaches a file to a ticket.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `isPublic` | query | no | — |
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### DELETE `/api/v1/tickets/{ticketId}/attachments/{attachmentId}`

**Delete Ticket attachment**

This API deletes an attachment from a ticket.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `attachmentId` | path | **yes** | — |
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/tickets/{ticketId}/attachments/{attachmentId}`

**Update Ticket attachment**

This API updates an existing attachment.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `attachmentId` | path | **yes** | — |
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `isPublic` | boolean (nullable) | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

