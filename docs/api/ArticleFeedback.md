# ArticleFeedback

Source: [`v1.0/ArticleFeedback.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/ArticleFeedback.json) @ `master`

### GET `/api/v1/articles/{articleId}/translations/{locale}/feedbacks`

**List feedback comments on article translation**

This API lists a particular number of comments received on a translation of an article, based on the limit defined.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `createdTimeRange` | query | no | Key that filters comments created within a specific date and time range. Enter the dates in the ISO date format of 'yyyy-MM-ddThh:mm:ss.SSSZ |
| `limit` | query | no | Number of comments to list. Default value is 10. |
| `from` | query | no | Index number, starting from which the comments must be fetched. Default value is 1. |
| `sortBy` | query | no | Key that sorts the comments based on a specific attribute: createdTime. To sort the comments in descending order, append a '-' before the va |
| `articleId` | path | **yes** | — |
| `locale` | path | **yes** | Locale of an article translation in which feedback comments to be fetched |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/articleFeedbacks/{feedbackId}`

**Get details of feedback comment**

This API fetches the details of a particular feedback comment.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `feedbackId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### DELETE `/api/v1/articleFeedbacks/{feedbackId}`

**Delete feedback comment**

This API deletes a particular feedback comment from an article.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `feedbackId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/articleFeedbacks`

**List feedback comments**

This API lists a particular number of comments received on an article, based on the limit defined.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `limit` | query | no | Number of comments to list. Default value is 10. |
| `rootCategoryIds` | query | no | Filter article feedback comments based on rootCategoryIds |
| `from` | query | no | Index number, starting from which the comments must be fetched. Default value is 1. |
| `sortBy` | query | no | Key that sorts the comments based on a specific attribute: createdTime. To sort the comments in descending order, append a '-' before the va |
| `departmentIds` | query | no | Filter article feedback comments based on department ids |
| `locale` | path | **yes** | Locale of an article translation in which feedback comments to be fetched |
| `timeRange` | query | no | Key that filters comments created within a specific date and time range. Enter the time limit in the formats of !@LAST_24_HRS,@! !@LAST_7_DA |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/articleFeedbacks/{feedbackId}/addAsTicket`

**Convert feedback comment into ticket**

This API adds a feedback comment as a ticket in your help desk portal and assigns it to the author of the article.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `feedbackId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `tags` | array (nullable) | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

