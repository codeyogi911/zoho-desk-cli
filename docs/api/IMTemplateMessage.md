# IMTemplateMessage

Source: [`v1.0/IMTemplateMessage.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/IMTemplateMessage.json) @ `master`

### GET `/api/v1/im/cannedMessages/{id}`

**Get a Template Message**

This API fetches details of a template message.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `id` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/im/cannedMessages`

**List Template Message**

This API lists all sessions

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `departmentId` | query | **yes** | Department ID for which the canned messages to be fetched |
| `type` | query | **yes** | Filter by MessageType. Allowed values are @TEMPLATE@ |
| _(1 cross-file ref not inlined)_ | | | |

