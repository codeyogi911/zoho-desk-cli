# IM_Session

Source: [`v1.0/IM_Session.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/IM_Session.json) @ `master`

### GET `/api/v1/im/sessions`

**List Sessions**

This API lists all sessions

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `modifiedAfter` | query | no | After which modified date conversations should be included. Enter a date in the ISO date format of yyyy-MM-ddThh:mm:ss.SSSZ. |
| `agentId` | query | no | Filter conversations assigned to an agent |
| `contactId` | query | no | Filter conversations of a contact |
| `profileId` | query | no | Filter conversations of a profile |
| `departmentId` | query | no | Filter conversations of all channels in given department |
| `limit` | query | no | Number of tickets to fetch |
| `from` | query | no | Index number, starting from which the tickets must be fetched |
| `assigneeFilter` | query | no | Assignment status filter for the conversations. Allowed values are @MINE@, @UNASSIGNED@ ,@NONE@ ,@BOT@ |
| `createdBefore` | query | no | Before which date conversations should be included. Enter a date in the ISO date format of yyyy-MM-ddThh:mm:ss.SSSZ. |
| `createdAfter` | query | no | After which date conversations should be included. Enter a date in the ISO date format of yyyy-MM-ddThh:mm:ss.SSSZ. |
| `channelId` | query | no | Filter conversations of a channel |
| `status` | query | no | Status filter for the conversations. Allowed values are @OPEN@, @ON_PROGRESS@ ,@ON_HOLD@ ,@BLOCKED@ |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/im/sessions/{id}`

**Get a session**

This API fetches details of an session.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `id` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

