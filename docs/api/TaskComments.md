# TaskComments

Source: [`v1.0/TaskComments.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/TaskComments.json) @ `master`

### GET `/api/v1/tasks/{entityId}/comments/{commentId}`

**Get a task comment**

This API fetches a task comment from the portal.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `commentId` | path | **yes** | — |
| `entityId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PUT `/api/v1/tasks/{entityId}/comments/{commentId}`

**Update a task comment**

This API updates an existing task comment.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `commentId` | path | **yes** | — |
| `entityId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `contentType` | string (nullable) | no | maxLength 100; enum: html, plainText |
| `content` | string (nullable) | no | maxLength 32000 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/tasks/{entityId}/comments`

**List all task comments**

This API lists a particular number of comments recorded on a task, based on the limit specified.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `limit` | query | no | No. of comments to fetch |
| `from` | query | no | Index number starting from which the comments must be fetched |
| `sortBy` | query | no | Sort comments by the @commentedTime@ attribute. The default sorting order is ascending. A @-@ prefix denotes descending order of sorting. |
| `entityId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/tasks/{entityId}/comments`

**Create a task comment**

This API adds a comment to a task.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `entityId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `contentType` | string (nullable) | no | maxLength 100; enum: html, plainText |
| `content` | string (nullable) | **yes** | maxLength 32000 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

