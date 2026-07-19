# IMCannedMessage

Source: [`v1.0/IMCannedMessage.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/IMCannedMessage.json) @ `master`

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
| `modifiedAfter` | query | no | After which date entities to be included. Enter a date in the ISO date format of yyyy-MM-ddThh:mm:ss.SSSZ. |
| `contactId` | query | **yes** | Contact id for which the canned message has to be applied |
| `departmentId` | query | **yes** | Department ID for which the canned messages to be fetched |
| `limit` | query | no | Number of canned messages to fetch |
| `from` | query | no | Index number, starting from which the canned messages must be fetched |
| `type` | query | **yes** | Filter by MessageType. Allowed values are @TEMPLATE@ |
| `isActive` | query | no | Canned Message Active Status |
| _(1 cross-file ref not inlined)_ | | | |

