# TicketFollowers

Source: [`v1.0/TicketFollowers.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/TicketFollowers.json) @ `master`

### POST `/api/v1/tickets/{ticketId}/removeFollowers`

**Remove ticket followers**

This API removes one or more users from the followers list of a ticket.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `followerIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/tickets/{ticketId}/addFollowers`

**Add ticket followers**

This API adds one or more users to the followers list of a ticket.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `followerIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/tickets/{ticketId}/followers`

**Get ticket followers**

This API fetches the list of users following a ticket. <br/></br/>_Note:_<br/>Sometimes, followers of a contact/account indirectly end up as ticket followers if the ticket is associated with the contact/account they follow. In that case, the _following_ key returns the value of the original module the user follows--*contact* or account. <br/></br/>Even in a case where the user first followed the ticket and then followed the contact/account associated with it, the following key returns the value contact or account. This is because the contact/account is the parent resource of the ticket.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

