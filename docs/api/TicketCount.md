# TicketCount

Source: [`v1.0/TicketCount.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/TicketCount.json) @ `master`

### GET `/api/v1/ticketsCount`

**Get tickets count**

This API returns the ticket count of your help desk.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `contactId` | query | no | ID of the contact who raised the ticket  |
| `departmentId` | query | no | ID of the department from which ticket count must be fetched. If you do not pass this parameter in the API request, ticket count across all  |
| `createdTimeRange` | query | no | Key that filters tickets created in a particular period of time. !Enter the from and to dates in the ISO date format of yyyy-MM-ddThh:mm:ss. |
| `modifiedTimeRange` | query | no | Key that filters tickets modified in a particular period of time. !Enter the from and to dates in the ISO date format of yyyy-MM-ddThh:mm:ss |
| `category` | query | no | Category of the ticket |
| `assigneeId` | query | no | ID of the agent assigned to resolve the ticket |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/ticketsCountByFieldValues`

**Get ticket count by field**

This API returns the ticket count of your help desk, filtered by a specific field.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `contactId` | query | no | ID of the contact who raised the ticket  |
| `departmentId` | query | no | ID of the department from which ticket count must be fetched. If you do not pass this parameter in the API request, ticket count across all  |
| `createdTimeRange` | query | no | Key that filters tickets created in a particular period of time. !Enter the from and to dates in the ISO date format of yyyy-MM-ddThh:mm:ss. |
| `modifiedTimeRange` | query | no | Key that filters tickets modified in a particular period of time. !Enter the from and to dates in the ISO date format of yyyy-MM-ddThh:mm:ss |
| `category` | query | no | Category of the ticket |
| `assigneeId` | query | no | ID of the agent assigned to resolve the ticket |
| `accountId` | query | no | ID of the account to which the ticket is mapped |
| `field` | query | **yes** | Field by which the ticket count must be filtered. Values allowed are. !@status,@! !@priority,@! !@channel,@! !@statusType,@! !@spam,@! !@esc |
| _(1 cross-file ref not inlined)_ | | | |

