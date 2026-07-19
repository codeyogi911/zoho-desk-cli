# TicketTimer

Source: [`v1.0/TicketTimer.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/TicketTimer.json) @ `master`

### GET `/api/v1/allActiveTimers`

**List active timers**

This API lists a particular number of currently active timers in a department, based on the limit specified. 

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `departmentId` | query | **yes** | ID of the department from which the timers must be fetched |
| `module` | query | no | Zoho Desk modules from which the timers must be fetched. Values allowed are: Tickets, Tasks, Events, and Calls. You can pass multiple values |
| `limit` | query | no | Number of timers to list |
| `startTime` | query | no | Point of time before or after which the timers were started. This parameter works in conjunction with the sortBy parameter. If the value of  |
| `sortBy` | query | no | Key that sorts the timers from oldest to latest (ascending order) or latest to oldest (descending order). Values allowed are: startTime (asc |
| `owners` | query | no |  Key that filters timers by Owner. Values allowed are any valid Owner ID or multiple Owner IDs separated by commas. |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/tickets/{caseId}/timer`

**Get Ticket Timer**

This API fetches the time elapsed in the ticket timer, along with the current state

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `caseId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/tickets/{caseId}/timer`

**Performs Ticket Timer actions**

This API performs timer-related actions, such as START, STOP, PAUSE and RESUME 

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `action` | query | **yes** |  Action of the timer.Supported actions are @START@, @STOP@, @PAUSE@ and @RESUME@ |
| `caseId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/myActiveTimers`

**Get Active Timer for an Agent**

This API fetches currently running timer details for an agent

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `departmentId` | query | **yes** | ID of the department from which the timers must be fetched |
| `limit` | query | no | Number of timers to list |
| `from` | query | no | from |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/tickets/{entityId}/activeTimer`

**List ticket timers**

This API fetches the details of timers currently active in a ticket.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Secondary information related to the timers. Value supported is @owner@. |
| `limit` | query | no | Number of timers to list |
| `from` | query | no | from |
| `entityId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

