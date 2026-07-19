# Activity

Source: [`v1.0/Activity.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/Activity.json) @ `master`

### POST `/api/v1/activities/emptySpam`

**Delete spam activities**

This API deletes all spam activities.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `departmentId` | string\|integer (nullable) | **yes** | ID of the department to which the activities belong |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/tickets/{ticketId}/activities`

**List ticket activities**

This API lists a particular number of activities associated with a ticket, based on the limit specified.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Allowed values are : contacts, assignee,tickets,teams,projects,integInfo. |
| `limit` | query | no | Number of activities to list |
| `from` | query | no | Index number, starting from which the activities must be fetched |
| `sortBy` | query | no | Sort by a specific attribute: @activityTime@ or @createdTime@.The default sorting order is ascending. A @-@ prefix denotes descending order  |
| `isSpam` | query | no | Key that denotes whether to fetch spam activities or not |
| `isCompleted` | query | no | Key that denotes whether the activity is completed or not |
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

