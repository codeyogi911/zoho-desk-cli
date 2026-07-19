# Event

Source: [`v1.0/Event.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/Event.json) @ `master`

### GET `/api/v1/events`

**List events**

This API lists a particular number of events, based on the limit specified.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | — |
| `departmentId` | query | **yes** | ID of the department from which the event count must be fetched |
| `limit` | query | no | Number of events to list |
| `from` | query | no | Index number, starting from which the events must be listed |
| `sortBy` | query | no | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/events`

**Create event**

This API adds an event entry to your help desk portal.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `contactId` | string\|integer (nullable) | no | ID of the contact associated with the event |
| `subject` | string (nullable) | no | Subject of the event; maxLength 300 |
| `departmentId` | string\|integer (nullable) | no | ID of the department associated with the event and ticket |
| `startTime` | string (nullable) | no | Time when the event started. The value of this key must be recorded in the ISO date format of yyyy-MM-ddThh:mm:ss.SSSZ.; maxLength 100 |
| `ownerId` | string\|integer (nullable) | no | ID of the user to whom the event is assigned |
| `priority` | string (nullable) | no | Priority of the event |
| `category` | string (nullable) | no | Category of the event; maxLength 120 |
| `ticketId` | string\|integer (nullable) | no | ID of the ticket associated with the event |
| `status` | string (nullable) | no | Completion status of the event |
| `duration` | string\|integer (nullable) | no | Duration of the event in seconds |
| `cf` | object (nullable) | no | — |
| `reminder` | $ref | no | — |
| `customFields` | object (nullable) | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/events/{eventId}`

**Get event**

This API fetches the details of an event.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Allowed values are : @contacts@, @assignee@,@tickets@,@teams@,@integInfo@,@creator@. |
| `eventId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/events/{eventId}`

**Update an event**

This API updates the details of an event.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `eventId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `contactId` | string\|integer (nullable) | no | ID of the contact associated with the event |
| `subject` | string (nullable) | no | Subject of the event; maxLength 300 |
| `departmentId` | string\|integer (nullable) | no | ID of the department associated with the event and ticket |
| `startTime` | string (nullable) | no | Time when the event started. The value of this key must be recorded in the ISO date format of yyyy-MM-ddThh:mm:ss.SSSZ.; maxLength 100 |
| `ownerId` | string\|integer (nullable) | no | ID of the user to whom the event is assigned |
| `priority` | string (nullable) | no | Priority of the event |
| `category` | string (nullable) | no | Category of the event; maxLength 120 |
| `ticketId` | string\|integer (nullable) | no | ID of the ticket associated with the event |
| `status` | string (nullable) | no | Completion status of the event |
| `duration` | string\|integer (nullable) | no | Duration of the event in seconds |
| `cf` | object (nullable) | no | — |
| `reminder` | $ref | no | — |
| `customFields` | object (nullable) | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/events/deleteSpam`

**Delete spam events**

This API deletes the given spam events

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `eventIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/events/updateMany`

**Update many events**

This API updates multiple events at once.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `isCustomField` | boolean (nullable) | no | — |
| `fieldName` | string (nullable) | **yes** | — |
| `ids` | $ref | **yes** | — |
| `fieldValue` | string (nullable) | no | maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/events/moveToTrash`

**Delete events**

This API moves event entries to the Recycle Bin of your help desk portal.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `entityIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/tickets/{ticketId}/events`

**List events by ticket**

This API lists a particular number of events associated with a ticket, based on the limit specified.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Allowed values are : contacts, assignee,tickets,teams,integInfo. |
| `limit` | query | no | Number of events to list |
| `from` | query | no | Index number, starting from which the events must be listed |
| `sortBy` | query | no | Sort by a specific attribute: @startTime@ or @createdTime@.The default sorting order is ascending. A @-@ prefix denotes descending order of  |
| `isSpam` | query | no | Key that denotes whether to fetch spam events or not |
| `isCompleted` | query | no | Key that denotes if the event was completed or not |
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/events/emptySpam`

**Empty spam events**

This API deletes all spam events.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `departmentId` | string\|integer (nullable) | **yes** | ID of the department to which the activities belong |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

