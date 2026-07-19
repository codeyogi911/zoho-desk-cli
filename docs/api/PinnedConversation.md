# PinnedConversation

Source: [`v1.0/PinnedConversation.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/PinnedConversation.json) @ `master`

### POST `/api/v1/tickets/{ticketId}/pins/unpin`

**Unpin a ticket's pin**

This API deletes one or more pins from a ticket.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `ids` | $ref | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/tickets/{ticketId}/pins`

**Get pins of a ticket**

This API fetches the list of pins of a particular ticket.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `types` | query | no | The type of pins to fetch as a comma separated list. The allowed values are @comments@ and @threads@ |
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/tickets/{ticketId}/pins`

**Create a pin on the ticket**

This API creates a new pin on the ticket.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `isPublic` | boolean (nullable) | no | — |
| `entityId` | string\|integer (nullable) | **yes** | — |
| `type` | string (nullable) | **yes** | maxLength 100; enum: COMMENTS, THREADS |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

