# TicketComment

Source: [`v1.0/TicketComment.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/TicketComment.json) @ `master`

### GET `/api/v1/tickets/{ticketId}/comments/{commentId}/history`

**Get a ticket comment history**

This API fetches the history of comments recorded on a ticket, including instances of adding and editing the comments.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Secondary information related to the comments The allowed values are @mentions@ and @plainText@. In the API request, you can pass @mention@, |
| `limit` | query | no | Number of comment activities to fetch |
| `from` | query | no | Index number, starting from which the comment activities must be fetched |
| `commentId` | path | **yes** | — |
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/tickets/{ticketId}/comments/{commentId}`

**Get ticket comment**

This API fetches a ticket comment from your help desk portal.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Secondary information related to the comments The allowed values are @mentions@ and @plainText@. In the API request, you can pass @mention@, |
| `commentId` | path | **yes** | — |
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### DELETE `/api/v1/tickets/{ticketId}/comments/{commentId}`

**Delete ticket comment**

This API deletes a comment.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `commentId` | path | **yes** | — |
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/tickets/{ticketId}/comments/{commentId}`

**Update ticket comment**

This API modifies an existing comment. To include an @mention, follow this format: zsu[@user:{zuid}]zsu.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `commentId` | path | **yes** | — |
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `content` | string (nullable) | **yes** | maxLength 32000 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/tickets/{ticketId}/comments`

**List all ticket comments**

This API lists a particular number of comments recorded on a ticket, based on the limit specified.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Secondary information related to the comments The allowed values are @mentions@ and @plainText@. In the API request, you can pass @mention@, |
| `limit` | query | no | Number of comment activities to fetch |
| `from` | query | no | Index number, starting from which the comment activities must be fetched |
| `sortBy` | query | no | Sort by the @commentedTime@ attribute. The default sorting order is ascending. A @-@ prefix denotes descending order of sorting. |
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/tickets/{ticketId}/comments`

**Create ticket comment**

This API adds a comment to a ticket. To include an _@mention_, follow this format: _zsu[@user:{zuid}]zsu_.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `ticketId` | path | **yes** | — |
| `parentConversationId` | query | no | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `isPublic` | boolean (nullable) | no | — |
| `attachmentIds` | array (nullable) | **yes** | — |
| `contentType` | string (nullable) | no | maxLength 100; enum: plainText, html |
| `content` | string (nullable) | **yes** | maxLength 32000 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

