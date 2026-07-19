# TaskTimeEntry

Source: [`v1.0/TaskTimeEntry.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/TaskTimeEntry.json) @ `master`

### GET `/api/v1/tasks/{taskId}/timeEntry`

**List Task Time Entries**

This API lists the time entries associated with a task.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no |  Secondary information related to the time entry. Value supported is @owner@. |
| `createdTimeRange` | query | no | Key that filters time entries created in a particular period of time. Enter the from and to dates in the ISO date format of yyyy-MM-ddThh:mm |
| `limit` | query | no | Number of time entries to fetch |
| `billStatus` | query | no | Key that filters time entries, based on their billing status: @nonBillable@ , @billable@ or @billed@ |
| `orderBy` | query | no | Key that sorts the time entries in ascending or descending order, based on the @executedTime@ attribute. Values allowed are @ASC@ (default)  |
| `from` | query | no | Index number, starting from which the time entries must be fetched |
| `modifiedTimeRange` | query | no | Key that filters time entries whose details were modified in a particular period of time. Enter the from and to dates in the ISO date format |
| `taskId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/tasks/{taskId}/timeEntry`

**Add a Task Time Entry**

This API creates a time entry in your help desk

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `taskId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `secondsSpent` | string\|integer (nullable) | no | Number of seconds in the time entry. |
| `cf` | object (nullable) | no | — |
| `executedTime` | string (nullable) | **yes** | Time when work related to the time entry was started.; maxLength 100 |
| `customFields` | object (nullable) | no | — |
| `fixedCost` | string (nullable) | no | Fixed cost; maxLength 100 |
| `minutesSpent` | string\|integer (nullable) | no | Number of minutes in the time entry. |
| `agentCostPerHour` | string (nullable) | no | Per hour cost of an agent.; maxLength 100 |
| `description` | string (nullable) | no | Description of the time entry; maxLength 100 |
| `hoursSpent` | string\|integer (nullable) | no | Number of hours in the time entry. |
| `ownerId` | string\|integer (nullable) | no | ID of the user associated with the time entry |
| `isBillable` | boolean (nullable) | no | Billing Preference |
| `mode` | string (nullable) | no | Mode configured in time tracking. Supported values are @Manual@ and @Auto@; maxLength 100; enum: MANUAL, AUTO |
| `requestChargeType` | string (nullable) | no | Type of request in the ticket. Values supported are Customer Service, Upgrade Request, Product Consultation, and Support and Maintenance.; maxLength 100; enum: Customer Service, Upgrade Request, Product Consultation, Support and Maintenance |
| `additionalCost` | string (nullable) | no | Additional cost incurred; maxLength 100 |
| `totalCost` | string (nullable) | no | Total cost incurred; maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/tasks/{taskId}/timeEntrySummation`

**Get summation of Task Time Entries**

This API fetches the sum of time entries associated with a task.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `billStatus` | query | no | Key that filters time entries, based on their billing status: @nonBillable@ , @billable@ or @billed@ |
| `taskId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/tasks/{taskId}/timeEntry/{taskTimeEntryId}`

**Get a Task Time Entry**

This API fetches a time entry recorded for a task.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Secondary information related to the time entry. Value supported is @owner@. |
| `taskTimeEntryId` | path | **yes** | — |
| `taskId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/tasks/{taskId}/timeEntry/{taskTimeEntryId}`

**Update a Task Time Entry**

This API updates details of an existing time entry.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `taskTimeEntryId` | path | **yes** | — |
| `taskId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `secondsSpent` | string\|integer (nullable) | no | Number of seconds in the time entry. |
| `cf` | object (nullable) | no | — |
| `executedTime` | string (nullable) | no | Time when work related to the time entry was started.; maxLength 100 |
| `customFields` | object (nullable) | no | — |
| `fixedCost` | string (nullable) | no | Fixed cost; maxLength 100 |
| `minutesSpent` | string\|integer (nullable) | no | Number of minutes in the time entry. |
| `agentCostPerHour` | string (nullable) | no | Per hour cost of an agent.; maxLength 100 |
| `description` | string (nullable) | no | Description of the time entry; maxLength 100 |
| `hoursSpent` | string\|integer (nullable) | no | Number of hours in the time entry. |
| `ownerId` | string\|integer (nullable) | no | ID of the user associated with the time entry |
| `isBillable` | boolean (nullable) | no | Billing Preference |
| `mode` | string (nullable) | no | Mode configured in time tracking. Supported values are @Manual@ and @Auto@; maxLength 100; enum: MANUAL, AUTO |
| `requestChargeType` | string (nullable) | no | Type of request in the ticket. Values supported are Customer Service, Upgrade Request, Product Consultation, and Support and Maintenance.; maxLength 100; enum: Customer Service, Upgrade Request, Product Consultation, Support and Maintenance |
| `additionalCost` | string (nullable) | no | Additional cost incurred; maxLength 100 |
| `totalCost` | string (nullable) | no | Total cost incurred; maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

