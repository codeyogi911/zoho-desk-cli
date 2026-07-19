# TicketTimeEntry

Source: [`v1.0/TicketTimeEntry.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/TicketTimeEntry.json) @ `master`

### GET `/api/v1/tickets/{ticketId}/timeEntry/{timeEntryId}`

**Get Ticket Time Entry**

This API fetches a time entry recorded for a ticket.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Secondary information related to the time entry. Value supported is @owner@. |
| `timeEntryId` | path | **yes** | — |
| `ticketId` | path | **yes** | ID of the ticket |
| _(1 cross-file ref not inlined)_ | | | |


### DELETE `/api/v1/tickets/{ticketId}/timeEntry/{timeEntryId}`

**Delete Ticket Time Entry**

This API deletes a time entry recorded for a ticket

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `timeEntryId` | path | **yes** | — |
| `ticketId` | path | **yes** | ID of the ticket |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/tickets/{caseId}/timeEntry`

**List Ticket Time Entries**

This API lists the time entries associated with a ticket.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Secondary information related to the time entry. Value supported is @owner@. |
| `module` | query | no | Module from which the time entries must be fetched. Values allowed are @tickets@ and @tasks@. |
| `createdTimeRange` | query | no | Key that filters time entries created in a particular period of time. Enter the from and to dates in the ISO date format of yyyy-MM-ddThh:mm |
| `limit` | query | no | Number of time entries to fetch |
| `billStatus` | query | no | Key that filters time entries, based on their billing status: @nonBillable@ , @billable@ or @billed@ |
| `orderBy` | query | no | Key that sorts the time entries in ascending or descending order, based on the @executedTime@ attribute. Values allowed are @ASC@ (default)  |
| `from` | query | no | Index number, starting from which the time entries must be fetched |
| `modifiedTimeRange` | query | no | Key that filters time entries whose details were modified in a particular period of time. Enter the from and to dates in the ISO date format |
| `caseId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PUT `/api/v1/tickets/{ticketId}/timeEntry/{teId}`

**Update Ticket Time Entry**

This API updates an existing ticket time entry

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `teId` | path | **yes** | — |
| `ticketId` | path | **yes** | ID of the ticket |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `secondsSpent` | string\|integer (nullable) | no | Number of seconds in the time entry. |
| `cf` | object (nullable) | no | — |
| `executedTime` | string (nullable) | no | Time when work related to the time entry was started.; maxLength 100 |
| `customFields` | object (nullable) | no | — |
| `minutesSpent` | string\|integer (nullable) | no | Number of minutes in the time entry. |
| `agentCostPerHour` | string (nullable) | no | Per hour cost of an agent.; maxLength 100 |
| `description` | string (nullable) | no | Description of the time entry; maxLength 100 |
| `hoursSpent` | string\|integer (nullable) | no | Number of hours in the time entry. |
| `ownerId` | string\|integer (nullable) | no | ID of the user associated with the time entry |
| `isBillable` | boolean (nullable) | no | Billing Preference |
| `billingType` | string (nullable) | no | Billing type configured in the time tracking. Possible values are @FIXED_COST_FOR_TICKETS@ @FIXED_COST_FOR_AGENTS@ @SPECIFIC_COST_PER_AGENT@ and @SPECIFIC_COST_; maxLength 100; enum: FIXED_COST_FOR_TICKETS, FIXED_COST_FOR_AGENTS, SPECIFIC_COST_PER_PROFILE, SPECIFIC_COST_PER_AGENT |
| `requestChargeType` | string (nullable) | no | Type of request in the ticket. Values supported are Customer Service, Upgrade Request, Product Consultation, and Support and Maintenance.; maxLength 100; enum: Customer Service, Upgrade Request, Product Consultation, Support and Maintenance |
| `additionalCost` | string (nullable) | no | Additional cost incurred; maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/tickets/{ticketId}/timeEntrySummation`

**Get summation of Ticket Time Entries**

This API fetches the sum of time entries associated with a ticket.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `module` | query | no | Module from which the time entries must be fetched. Values allowed are @tickets@ and @tasks@. |
| `billStatus` | query | no | Key that filters time entries, based on their billing status: @nonBillable@ , @billable@ or @billed@ |
| `ticketId` | path | **yes** | ID of the ticket |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/tickets/{ticketId}/timeEntry`

**Add Ticket Time Entry**

This API adds a time entry in your help desk

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `ticketId` | path | **yes** | ID of the ticket |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `secondsSpent` | string\|integer (nullable) | no | Number of seconds in the time entry. |
| `cf` | object (nullable) | no | — |
| `executedTime` | string (nullable) | **yes** | Time when work related to the time entry was started.; maxLength 100 |
| `customFields` | object (nullable) | no | — |
| `minutesSpent` | string\|integer (nullable) | no | Number of minutes in the time entry. |
| `agentCostPerHour` | string (nullable) | no | Per hour cost of an agent.; maxLength 100 |
| `description` | string (nullable) | no | Description of the time entry; maxLength 100 |
| `hoursSpent` | string\|integer (nullable) | no | Number of hours in the time entry. |
| `ownerId` | string\|integer (nullable) | no | ID of the user associated with the time entry |
| `isBillable` | boolean (nullable) | no | Billing Preference |
| `billingType` | string (nullable) | no | Billing type configured in the time tracking. Possible values are @FIXED_COST_FOR_TICKETS@ @FIXED_COST_FOR_AGENTS@ @SPECIFIC_COST_PER_AGENT@ and @SPECIFIC_COST_; maxLength 100; enum: FIXED_COST_FOR_TICKETS, FIXED_COST_FOR_AGENTS, SPECIFIC_COST_PER_PROFILE, SPECIFIC_COST_PER_AGENT |
| `requestChargeType` | string (nullable) | no | Type of request in the ticket. Values supported are Customer Service, Upgrade Request, Product Consultation, and Support and Maintenance.; maxLength 100; enum: Customer Service, Upgrade Request, Product Consultation, Support and Maintenance |
| `additionalCost` | string (nullable) | no | Additional cost incurred; maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/tickets/{ticketId}/timeEntryByBillingType`

**Get Ticket Time Entries by Billing Type**

This API fetches time entries for a ticket created after recently modified time of the given billing type from your help desk

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | **yes** | Allowed value is : @owner@  |
| `billingType` | query | **yes** | Allowed values are @FIXED_COST_FOR_TICKETS@ @FIXED_COST_FOR_AGENTS@ @SPECIFIC_COST_PER_AGENT@ @SPECIFIC_COST_PER_PROFILE@ |
| `ticketId` | path | **yes** | ID of the ticket |
| _(1 cross-file ref not inlined)_ | | | |

