# NewTicketHistory

Source: [`v1.0/NewTicketHistory.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/NewTicketHistory.json) @ `master`

### GET `/api/v1/tickets/{ticketId}/History`

**Get ticket history**

This API fetches details of all actions — called events — performed on a ticket and in the sub-tabs on the ticket detail page. To view a detailed documentation for this API, visit <a href='https://help.zoho.com/portal/en/kb/desk/for-developers/rest-apis/articles/get-ticket-history-api-explained-in-detail' target='_blank'>this page</a>.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `agentId` | query | no | Key that filters details of actions performed by a particular agent. Value allowed is the agent's ID in Zoho Desk. |
| `fieldName` | query | no | Key that filters the history of a particular field. The value for this key must be the apiName of the field. |
| `eventFilter` | query | no |  Key that filters events, based on their type. Values allowed are: @CommentHistory@, @TimeEntryHistory@, @TaskHistory@, @CallHistory@, @Even |
| `limit` | query | no | Number of events to list |
| `from` | query | no | Index number, starting from which the events must be fetched |
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

