# Call

Source: [`v1.0/Call.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/Call.json) @ `master`

### POST `/api/v1/calls/updateMany`

**Update many calls**

This API updates multiple calls at once.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `isCustomField` | boolean (nullable) | no | — |
| `fieldName` | string (nullable) | **yes** | — |
| `ids` | $ref | **yes** | — |
| `fieldValue` | string (nullable) | no | maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/calls/{callId}`

**Get call**

This API fetches the details of a call.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Additional information related to the call. Values allowed are: @contacts@, @assignee@,@tickets@,@teams@,@livecalls@,@creator@. |
| `callId` | path | **yes** | ID of the live call |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/calls/{callId}`

**Update call**

This API updates the details of a call.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `callId` | path | **yes** | ID of the live call |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `contactId` | string\|integer (nullable) | no | ID of the contact associated with the call |
| `subject` | string (nullable) | no | Subject of the call; maxLength 300 |
| `departmentId` | string\|integer (nullable) | no | ID of the department from which the activities must be fetched |
| `startTime` | string (nullable) | no | Time when the call started. The value of this key must be recorded in the ISO date format of yyyy-MM-ddThh:mm:ss.SSSZ.; maxLength 100 |
| `ownerId` | string\|integer (nullable) | no | ID of the user to whom the call is assigned |
| `priority` | string (nullable) | no | Priority of the call |
| `ticketId` | string\|integer (nullable) | no | ID of the ticket associated with the call |
| `status` | string (nullable) | no | Completion status of the call; enum: Completed, Scheduled, Missed, Canceled, In Progress |
| `duration` | string\|integer (nullable) | no | Duration of the call in seconds |
| `cf` | object (nullable) | no | — |
| `reminder` | $ref | no | — |
| `customFields` | object (nullable) | no | — |
| `direction` | string (nullable) | no | Direction of the call: inbound or outbound; maxLength 100; enum: outbound, inbound |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/calls/moveToTrash`

**Delete calls**

This API moves call entries to the Recycle Bin of your help desk portal.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `entityIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/calls/{callId}/clearLiveCall`

**Clear live call mapping from an activity**

This API clears the live call mapping from an activity

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `callId` | path | **yes** | ID of the live call |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/calls`

** List calls**

This API fetches a particular number of calls, based on the limit specified.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | — |
| `departmentId` | query | **yes** | ID of the department from which the calls count must be fetched |
| `limit` | query | no | Number of calls to list |
| `from` | query | no | Index number, starting from which the calls must be listed |
| `sortBy` | query | no | — |
| `startTime` | query | no | — |
| `departmentIds` | query | no | — |
| `isCompleted` | query | no | Key that denotes if the call was completed or not |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/calls`

**Create call**

This API adds a call entry to your help desk portal.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `contactId` | string\|integer (nullable) | no | ID of the contact associated with the call |
| `subject` | string (nullable) | no | Subject of the call; maxLength 300 |
| `departmentId` | string\|integer (nullable) | no | ID of the department from which the activities must be fetched |
| `startTime` | string (nullable) | no | Time when the call started. The value of this key must be recorded in the ISO date format of yyyy-MM-ddThh:mm:ss.SSSZ.; maxLength 100 |
| `ownerId` | string\|integer (nullable) | no | ID of the user to whom the call is assigned |
| `priority` | string (nullable) | no | Priority of the call |
| `ticketId` | string\|integer (nullable) | no | ID of the ticket associated with the call |
| `status` | string (nullable) | no | Completion status of the call; enum: Completed, Scheduled, Missed, Canceled, In Progress |
| `duration` | string\|integer (nullable) | no | Duration of the call in seconds |
| `cf` | object (nullable) | no | — |
| `reminder` | $ref | no | — |
| `customFields` | object (nullable) | no | — |
| `direction` | string (nullable) | no | Direction of the call: inbound or outbound; enum: outbound, inbound |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/calls/deleteSpam`

**Delete spam calls**

This API deletes the given spam calls

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `callIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/calls/emptySpam`

**Empty spam calls**

This API deletes all spam calls.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `departmentId` | string\|integer (nullable) | **yes** | ID of the department to which the activities belong |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/tickets/{ticketId}/calls`

**List calls by ticket**

This API lists a particular number of calls associated with a ticket, based on the limit specified.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Allowed values are : @contacts@, @assignee@,@tickets@,@teams@. |
| `limit` | query | no | Number of calls to list |
| `from` | query | no | Index number, starting from which the calls must be listed |
| `sortBy` | query | no | Sort by a specific attribute: @startTime@ or @createdTime@.The default sorting order is ascending. A @-@ prefix denotes descending order of  |
| `isSpam` | query | no | Key that denotes whether to fetch spam calls or not |
| `isCompleted` | query | no | Key that denotes if the call was completed or not |
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

