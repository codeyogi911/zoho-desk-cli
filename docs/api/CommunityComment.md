# CommunityComment

Source: [`v1.0/CommunityComment.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/CommunityComment.json) @ `master`

### POST `/api/v1/communityTopics/{topicId}/comments/{commentId}/markSpam`

**Report topic comment as spam**

This API marks a comment on a forum topic as spam.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `topicId` | path | **yes** | — |
| `commentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/community/markAllCommentsAsSpam`

**Report multiple comments as spam**

This API marks multiple comments on a forum topic as spam.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `reason` | string (nullable) | **yes** | Reason for marking the comment as spam; maxLength 1000 |
| `commentIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/communityComments/restore`

**Restore community topic trashed comments**

This API restores comments that were trashed from forum topics.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `commentIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/communityModeration/comments`

**List comments pending moderation**

This API lists a particular number of comments that are pending moderation, based on the limit defined.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `limit` | query | no | Number of comments to list |
| `from` | query | no | Index number, starting from which the comments must be listed |
| `categoryId` | query | no | ID of the community category from which the comments must be fetched |
| `status` | query | **yes** | Moderation status of the comments. Values allowed are: @AWAITINGAPPROVAL@, @SPAM@, and @TRASHED@. |
| _(1 cross-file ref not inlined)_ | | | |


### DELETE `/api/v1/communityComments`

**Permanently delete topic comments**

This API permanently deletes comments from the trash of your help desk portal. 

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `commentIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/communityComments/count`

**Get Comments Views Count**

This API fetches the total count of the comments based on the selected view.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `viewId` | query | **yes** | ID of a view for which you need to get the count |
| `type` | query | no | Type of topics to list. Values allowed are: @ANNOUNCEMENT@, @DISCUSSION@, @IDEA@, @PROBLEM@, and @QUESTION@. |
| `categoryId` | query | no | ID of the community category from which the comments must be fetched |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/communityTopics/{topicId}/comments/{commentId}`

**Get community topic comment**

This API fetches a comment received on a topic.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `topicId` | path | **yes** | — |
| `commentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/communityTopics/{topicId}/comments/{commentId}`

**Update community topic comment**

This API helps update a published comment.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `topicId` | path | **yes** | — |
| `commentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `attachmentIds` | array (nullable) | no | — |
| `content` | string (nullable) | no | Content of the comment/reply; maxLength 50000 |
| `notifyMentions` | boolean (nullable) | no | whether to notify mentioned user while updateing content. |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/communityTopics/{topicId}/comments/{commentId}/moveToTrash`

**Delete community topic comment**

This API deletes a comment from a topic.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `topicId` | path | **yes** | — |
| `commentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/communityComments/approve`

**Approve community topic comments**

This API approves comments that are pending moderation.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `commentIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/communityTopics/{topicId}/comments/{parentCommentId}/replies`

**Add community topic reply**

This API helps add a reply to a comment on a forum topic.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `topicId` | path | **yes** | — |
| `parentCommentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `attachmentIds` | array (nullable) | no | — |
| `content` | string (nullable) | **yes** | Content of the reply; maxLength 50000 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/communityTopics/{topicId}/comments/{commentId}/replies/{replyId}/moveToTrash`

**Trash community topic reply**

This API deletes a reply to a topic comment.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `topicId` | path | **yes** | — |
| `replyId` | path | **yes** | — |
| `commentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/communityUsers/{userId}/comments`

**List community topic comments by user**

This API lists a particular number of comments by a user, based on the limit defined.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `limit` | query | no | Number of comments to list |
| `from` | query | no | Index number, starting from which the comments must be listed |
| `startTime` | query | no | Starting time of the time range in which the comments should have been created. The value must be expressed according to the GMT time zone. |
| `endTime` | query | no | Ending time of the time range in which the comments should have been created. The value must be expressed according to the GMT time zone. |
| `categoryId` | query | no | ID of the community category from which the comments must be fetched |
| `userId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/communityTopics/{topicId}/comments/{commentId}/replies/{replyId}`

**Update community topic reply**

This API helps update a published reply.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `topicId` | path | **yes** | — |
| `replyId` | path | **yes** | — |
| `commentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `attachmentIds` | array (nullable) | no | — |
| `content` | string (nullable) | no | Content of the comment/reply; maxLength 50000 |
| `notifyMentions` | boolean (nullable) | no | whether to notify mentioned user while updateing content. |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/communityComments/moveToTrash`

**Trash unmoderated community topic comments**

This API trashes comments that are yet to be approved for publishing on a forum topic. 

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `commentIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/communityTopics/{topicId}/comments`

**List community topic comments**

This API lists a particular number of comments on a topic, based on the limit defined. 

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `latestCommentsFirst` | query | no | Key that defines the listing order of the comments. Setting @TRUE@ lists the latest comments first (descending order) and setting @FALSE@ li |
| `limit` | query | no | Number of comments to list |
| `from` | query | no | Index number, starting from which the comments must be listed |
| `startTime` | query | no | Starting time of the time range in which the comments should have been created. The value must be expressed according to the GMT time zone. |
| `endTime` | query | no | Ending time of the time range in which the comments should have been created. The value must be expressed according to the GMT time zone. |
| `topicId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/communityTopics/{topicId}/comments`

**Add community topic comment**

This API helps add a comment to a forum topic.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `topicId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `attachmentIds` | array (nullable) | no | — |
| `content` | string (nullable) | **yes** | Content of the comment; maxLength 50000 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

