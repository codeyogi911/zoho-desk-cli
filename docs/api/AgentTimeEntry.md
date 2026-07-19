# AgentTimeEntry

Source: [`v1.0/AgentTimeEntry.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/AgentTimeEntry.json) @ `master`

### GET `/api/v1/agents/{agentId}/timeEntry`

**List Agent Time Entries**

This API lists the time entries associated with an agent.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Secondary information related to the time entry. Value supported is @owner@. |
| `module` | query | no | Module from which the time entries must be fetched. Values allowed are @tickets@ and @tasks@. |
| `departmentId` | query | no | ID of the department |
| `createdTimeRange` | query | no | Key that filters time entries created in a particular period of time. Enter the from and to dates in the ISO date format of yyyy-MM-ddThh:mm |
| `limit` | query | no | Number of time entries to fetch |
| `billStatus` | query | no | Key that filters time entries, based on their billing status: @nonBillable@ , @billable@ or @billed@ |
| `orderBy` | query | no | Key that sorts the time entries in ascending or descending order, based on the @executedTime@ attribute. Values allowed are @ASC@ (default)  |
| `from` | query | no | Index number, starting from which the time entries must be fetched |
| `modifiedTimeRange` | query | no | Key that filters time entries whose details were modified in a particular period of time. Enter the from and to dates in the ISO date format |
| `agentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/agents/{agentId}/timeEntrySummation`

**Get summation of Agent Time Entries**

This API fetches the sum of time entries associated with an agent.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `module` | query | no | Module from which the time entries must be fetched. Values allowed are @tickets@ and @tasks@. |
| `departmentId` | query | no | ID of the department |
| `billStatus` | query | no | Key that filters time entries, based on their billing status: @nonBillable@ , @billable@ or @billed@ |
| `agentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/agents/{agentId}/timeEntry/{agentTimeEntryId}`

**Get an Agent Time Entry**

This API fetches a time entry related to an agent.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Secondary information related to the time entry. Value supported is owner. |
| `agentId` | path | **yes** | — |
| `agentTimeEntryId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

