# ContactTimeEntry

Source: [`v1.0/ContactTimeEntry.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/ContactTimeEntry.json) @ `master`

### GET `/api/v1/contacts/{contactId}/timeEntrySummation`

**Get summation of Contact Time Entries**

This API fetches summation of time entries for a contact from your help desk

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `module` | query | no | Module Preference. It can be either @tickets@ @tasks@ |
| `departmentId` | query | no | ID of the department |
| `billStatus` | query | no | Key that filters time entries, based on their billing status: @nonBillable@ , @billable@ or @billed@ |
| `contactId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/contacts/{contactId}/timeEntry`

**List Contact Time Entries**

This API lists time entries recorded for a ticket or task related to a contact.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Secondary information related to the time entry. Value supported is @owner@ |
| `module` | query | no | Module Preference. It can be either @tickets@ @tasks@ |
| `departmentId` | query | no | ID of the department |
| `createdTimeRange` | query | no | Key that filters time entries created in a particular period of time. Enter the from and to dates in the ISO date format of yyyy-MM-ddThh:mm |
| `limit` | query | no | Number of time entries to fetch |
| `billStatus` | query | no | Key that filters time entries, based on their billing status: @nonBillable@ , @billable@ or @billed@ |
| `orderBy` | query | no | Key that sorts the time entries in ascending or descending order, based on the @executedTime@ attribute. Values allowed are @ASC@ (default)  |
| `from` | query | no | Index number, starting from which the time entries must be fetched. |
| `modifiedTimeRange` | query | no | Key that filters time entries whose details were modified in a particular period of time. Enter the from and to dates in the ISO date format |
| `contactId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

