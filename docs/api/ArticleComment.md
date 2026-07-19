# ArticleComment

Source: [`v1.0/ArticleComment.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/ArticleComment.json) @ `master`

### GET `/api/v1/articles/{articleId}/translations/{locale}/comments`

**List all translation comments**

This API lists a particular number of comments recorded on an article translation, based on the limit specified.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Allowed values: ticket |
| `limit` | query | no | No. of comments to fetch |
| `from` | query | no | Index number starting from which the comments must be fetched |
| `sortBy` | query | no | Sort comments by the @commentedTime@ attribute. The default sorting order is ascending. @-commentedTime@ denotes descending order of sorting |
| `articleId` | path | **yes** | — |
| `locale` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/articles/{articleId}/translations/{locale}/comments`

**Create a translation comment**

This API adds a comment to an article translation.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `articleId` | path | **yes** | — |
| `locale` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `isPublic` | boolean (nullable) | **yes** | Visibility of the comment, which can be set only at the time of commenting.  |
| `attachmentIds` | array (nullable) | no | — |
| `contentType` | string (nullable) | **yes** | Used to denote the content-type which maybe @html@ or @plainText@. The default type is @html@.; maxLength 100; enum: plainText, html |
| `content` | string (nullable) | **yes** | Content of the comment. To retrieve or set user mentions, use this code format: AGENT : _zsu[@user:{zuid}]zsu_, Enduser : _zsu[@enduser:{zuid}]zsu_, Group : _zs; maxLength 32000 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/articles/{articleId}/translations/{locale}/comments/{commentId}`

**Get a article translation comment**

This API fetches an article translation comment from the portal.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `articleId` | path | **yes** | — |
| `commentId` | path | **yes** | — |
| `locale` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### DELETE `/api/v1/articles/{articleId}/translations/{locale}/comments/{commentId}`

**Delete a translation comment**

This API deletes an existing article translation comment.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `articleId` | path | **yes** | — |
| `commentId` | path | **yes** | — |
| `locale` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/articles/{articleId}/translations/{locale}/comments/{commentId}`

**Update a translation comment**

This API updates an existing article translation comment.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `articleId` | path | **yes** | — |
| `commentId` | path | **yes** | — |
| `locale` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `isPublic` | boolean (nullable) | no | Visibility of the comment, which can be set only at the time of commenting.  |
| `attachmentIds` | array (nullable) | no | — |
| `contentType` | string (nullable) | no | Used to denote the content-type which maybe @html@ or @plainText@. The default type is @html@.; maxLength 100; enum: plainText, html |
| `content` | string (nullable) | no | Content of the comment. To retrieve or set user mentions, use this code format: AGENT : _zsu[@user:{zuid}]zsu_, Enduser : _zsu[@enduser:{zuid}]zsu_, Group : _zs; maxLength 32000 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

