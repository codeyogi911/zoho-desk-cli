# TicketApprovals

Source: [`v1.0/TicketApprovals.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/TicketApprovals.json) @ `master`

### GET `/api/v1/tickets/{ticketId}/approvals`

**List approvals**

This API lists the approvals submitted in your help desk.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/tickets/{ticketId}/approvals`

**Create approval**

This API creates an approval in your help desk.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `approverIds` | array (nullable) | **yes** | — |
| `subject` | string (nullable) | **yes** | maxLength 1000 |
| `description` | string (nullable) | no | maxLength 65535 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/tickets/{ticketId}/approvals/{approvalId}`

**Get approval**

This API fetches the details of an approval.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `approvalId` | path | **yes** | — |
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/tickets/{ticketId}/approvals/{approvalId}`

**Update approval**

This API updates the details of an existing ticket approval.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `approvalId` | path | **yes** | — |
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `status` | string (nullable) | **yes** | maxLength 100; enum: Approved, Rejected |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

