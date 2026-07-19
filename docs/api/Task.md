# Task

Source: [`v1.0/Task.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/Task.json) @ `master`

### POST `/api/v1/tasks/updateMany`

**Update many tasks**

This API updates multiple tasks at once.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `isCustomField` | boolean (nullable) | no | — |
| `fieldName` | string (nullable) | **yes** | — |
| `ids` | $ref | **yes** | — |
| `fieldValue` | string (nullable) | no | maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/tasks/deleteSpam`

**Delete spam tasks**

This API deletes the given spam tasks

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `taskIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/tasks/{taskId}`

**Get task**

This API fetches a task from your help desk portal.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Additional information related to the task. Values allowed are: @contacts@, @assignee@,@tickets@,@teams@,@creator@. |
| `taskId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/tasks/{taskId}`

**Update a task**

This API helps update the details of a task.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `taskId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `contactId` | string\|integer (nullable) | no | ID of the contact associated with the task |
| `subject` | string (nullable) | no | Subject of the task; maxLength 300 |
| `departmentId` | string\|integer (nullable) | no | ID of the department in which the task must be created |
| `dueDate` | string (nullable) | no | Due date for completing the task; maxLength 100 |
| `ownerId` | string\|integer (nullable) | no | ID of the user to whom the task is assigned |
| `priority` | string (nullable) | no | Priority of the task |
| `ticketId` | string\|integer (nullable) | no | ID of the ticket with which the task must be associated |
| `status` | string (nullable) | no | Status of task completion |
| `alertType` | array (nullable) | no | — |
| `cf` | object (nullable) | no | — |
| `customFields` | object (nullable) | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/tasks/emptySpam`

**Empty spam tasks**

This API deletes all spam tasks.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `departmentId` | string\|integer (nullable) | **yes** | ID of the department to which the activities belong |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/tasks/moveToTrash`

**Delete tasks**

This API moves task entries to the Recycle Bin of your help desk portal.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `entityIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/tasks`

**List tasks**

This API fetches a particular number of tasks, based on the limit specified.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | — |
| `departmentId` | query | **yes** | ID of the department from which the task count must be fetched |
| `limit` | query | no | Number of tasks to list |
| `from` | query | no | Index number, starting from which the tasks must be listed |
| `sortBy` | query | no | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/tasks`

**Create task**

This API creates a task in your help desk portal.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `contactId` | string\|integer (nullable) | no | ID of the contact associated with the task |
| `subject` | string (nullable) | no | Subject of the task; maxLength 300 |
| `departmentId` | string\|integer (nullable) | no | ID of the department in which the task must be created |
| `dueDate` | string (nullable) | no | Due date for completing the task; maxLength 100 |
| `ownerId` | string\|integer (nullable) | no | ID of the user to whom the task is assigned |
| `priority` | string (nullable) | no | Priority of the task |
| `ticketId` | string\|integer (nullable) | no | ID of the ticket with which the task must be associated |
| `status` | string (nullable) | no | Status of task completion |
| `alertType` | array (nullable) | no | — |
| `cf` | object (nullable) | no | — |
| `customFields` | object (nullable) | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/tickets/{ticketId}/tasks`

**List tasks by ticket**

This API lists all tasks associated with a particular ticket.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Additional information related to the task. Values allowed are: @contacts@, @assignee@,@tickets@,@teams@,@projects@. |
| `limit` | query | no | Number of tasks to list |
| `from` | query | no | Index number, starting from which the tasks must be listed |
| `sortBy` | query | no | Key that sorts the tasks by a specific attribute: @dueDate@ or @createdTime@.The default sorting order is ascending. A @-@ prefix denotes a  |
| `isSpam` | query | no | Key that denotes whether to fetch spam tasks or not |
| `isCompleted` | query | no | Key that denotes if the task was completed or not |
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/tasks/count`

**List all tasks count**

This API returns the number of tasks in your help desk.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `viewId` | query | **yes** | ID of the view to apply while fetching the resources |
| `departmentId` | query | **yes** | ID of the department from which the task count must be fetched |
| `dueDate` | query | no | Filter by task duedate. Values allowed are @Overdue@, @Tomorrow@, @CurrentWeek@, @CurrentMonth@ and @Today@. You can include both values by  |
| `assignee` | query | no |  Key that filters tasks by assignee. A valid assigneeId must be passed for this parameter. Multiple assigneeIds can be passed as comma-separ |
| _(1 cross-file ref not inlined)_ | | | |

