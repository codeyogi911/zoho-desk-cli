# EventComments

Source: [`v1.0/EventComments.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/EventComments.json) @ `master`

### GET `/api/v1/events/{eventId}/comments`

**List all event comments**

This API lists a particular number of comments recorded on a event, based on the limit specified.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Secondary information related to the comments. Value allowed is @mentions@, which returns the details of users mentioned in the comments. |
| `limit` | query | no | No. of comments to fetch |
| `from` | query | no | Index number starting from which the comments must be fetched |
| `sortBy` | query | no | Sort comments by the @commentedTime@ attribute. The default sorting order is ascending. A @-@ prefix denotes descending order of sorting. |
| `eventId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/events/{eventId}/comments`

**Create a event comment**

This API adds a comment to a event.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `eventId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `contentType` | string (nullable) | no | maxLength 100; enum: html, plainText |
| `content` | string (nullable) | **yes** | maxLength 32000 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/events/{eventId}/comments/{commentId}`

**Get a event comment**

This API fetches a event comment from the portal.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Secondary information related to the comments. Value allowed is @mentions@, which returns the details of users mentioned in the comments. |
| `eventId` | path | **yes** | — |
| `commentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PUT `/api/v1/events/{eventId}/comments/{commentId}`

**Update a event comment**

This API updates an existing event comment.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `eventId` | path | **yes** | — |
| `commentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `contentType` | string (nullable) | no | maxLength 100; enum: html, plainText |
| `content` | string (nullable) | no | maxLength 32000 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

