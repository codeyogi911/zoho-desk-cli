# AccountComments

Source: [`v1.0/AccountComments.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/AccountComments.json) @ `master`

### GET `/api/v1/accounts/{accountId}/comments/{commentId}`

**Get an account comment**

This API fetches an account comment from the portal.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Secondary information related to the comments. Value allowed is mentions, which returns the details of users mentioned in the comments. |
| `accountId` | path | **yes** | — |
| `commentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PUT `/api/v1/accounts/{accountId}/comments/{commentId}`

**Update an account comment**

This API updates an existing account comment.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `accountId` | path | **yes** | — |
| `commentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `content` | string (nullable) | no | maxLength 32000 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### DELETE `/api/v1/accounts/{accountId}/comments/{commentId}`

**Delete an account comment**

This API deletes an existing account comment.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `accountId` | path | **yes** | — |
| `commentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/accounts/{accountId}/comments`

**List all account comments**

This API lists a particular number of comments recorded on an account, based on the limit specified.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Secondary information related to the comments. Value allowed is mentions, which returns the details of users mentioned in the comments. |
| `limit` | query | no | No. of comments to fetch |
| `from` | query | no | Index number starting from which the comments must be fetched. |
| `sortBy` | query | no | sortby can be @commentedTime@. default order : commentedTime in descending order , prefix @-@ denotes desc |
| `accountId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/accounts/{accountId}/comments`

**Create an account comment**

This API adds a comment to an account.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `accountId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `contentType` | string (nullable) | no | maxLength 100; enum: plainText, html |
| `content` | string (nullable) | **yes** | maxLength 32000 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

