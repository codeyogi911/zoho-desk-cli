# CommunityTopic

Source: [`v1.0/CommunityTopic.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/CommunityTopic.json) @ `master`

### POST `/api/v1/communityTopics/{topicId}/unmoderate`

**Unmoderate community topic**

This API helps unmoderate a forum topic, which means user comments are published without reviewing.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `topicId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/communityTopics`

**List forum topics**

This API lists a particular number of forum topics, based on the limit defined.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `limit` | query | no | Number of topics to list |
| `from` | query | no | Index number, starting from which the topics must be listed |
| `type` | query | no | Type of topics to list. Values allowed are: @ANNOUNCEMENT@, @DISCUSSION@, @IDEA@, @PROBLEM@, and @QUESTION@. |
| `tagName` | query | no | Tag by which topics must be filtered |
| `isSticky` | query | no | Key that defines whether the topics to list must be sticky posts or not |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/communityTopics`

**Add community topic**

This API helps add a forum topic in the user community. 

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `mailTo` | array (nullable) | no | — |
| `permalink` | string (nullable) | no | permalink of the topic to be created; maxLength 100 |
| `isSticky` | boolean (nullable) | no | Key that defines whether the topic must be pinned to the topics list page or not |
| `categoryId` | string\|integer (nullable) | no | ID of the community category in which the topic must be posted |
| `content` | string (nullable) | no | Body content of the topic; maxLength 50000 |
| `notifyMe` | boolean (nullable) | no | Key that defines whether the creator of the topic must be notified about further user actions on the topic or not |
| `tags` | array (nullable) | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### DELETE `/api/v1/communityTopics`

**Permanently delete trashed community topics**

This API permanently deletes forum topics from the trash.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `topicIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/communityTopics/{topicId}/associateTags`

**Associate tags to community topic**

This API associates quick access/reference tags to a forum topic.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `topicId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `tags` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/communityTopics/approve`

**Approve topics**

This API helps to approve topics and publish them on the forum.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `topicIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/communityTopics/{topicId}/markSpam`

**Report topic as spam**

This API marks a forum topic as spam.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `topicId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `reason` | string (nullable) | **yes** | Reason for marking the topic as spam; maxLength 1000 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### PUT `/api/v1/communityTopics/{topicId}/updateDraft`

**Update Drafted Topic**

This API helps update the draft of a forum topic.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `topicId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `permalink` | string (nullable) | no | permalink of the topic to be created; maxLength 100 |
| `isSticky` | boolean (nullable) | no | Key that defines whether the topic must be pinned to the topics list page or not |
| `categoryId` | string\|integer (nullable) | no | ID of the community category in which the topic must be posted |
| `content` | string (nullable) | no | Body content of the topic; maxLength 50000 |
| `notifyMe` | boolean (nullable) | no | Key that defines whether the creator of the topic must be notified about further user actions on the topic or not |
| `tags` | array (nullable) | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/communityTopics/{topicId}`

**Get topic**

This API fetches a forum topic from the user community.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Additional information related to the topics. Values allowed are: @seo@, @featuredImage@ and @participantsCount@. |
| `topicId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/communityTopics/{topicId}`

**Update community topic**

This API helps update a published forum topic.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `topicId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `featuredImage` | $ref | no | — |
| `subject` | string (nullable) | no | Title of the topic; maxLength 1000 |
| `attachmentIds` | array (nullable) | no | — |
| `label` | string (nullable) | no | Status label of the topic. The value of this key varies according to the topic type. Values allowed are: @NOSTATUS@, @NEEDMOREINFO@, @WORKINGONIT@, @ANSWERED@, ; maxLength 100 |
| `type` | string (nullable) | no | Type of topic. Values allowed are: @ANNOUNCEMENT@, @DISCUSSION@, @IDEA@, @PROBLEM@, and @QUESTION@.; maxLength 100; enum: QUESTION, IDEA, ANNOUNCEMENT, PROBLEM, DISCUSSION |
| `seo` | $ref | no | — |
| `content` | string (nullable) | no | Body content of the topic; maxLength 50000 |
| `notifyMentions` | boolean (nullable) | no | whether to notify mentioned user while updateing content. |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### DELETE `/api/v1/communityTopics/{topicId}/deleteDraft`

**Delete drafted community topic**

This API deletes a topic draft from the user community.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `topicId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/communityTopics/{topicId}/followers`

**List all community topic followers**

This API lists a particular number of users who follow a forum topic, based on the limit defined. 

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `limit` | query | no | Number of users to list |
| `from` | query | no | Index number, starting from which the users must be listed. |
| `userType` | query | no | Filters based on the type of the user who follows it. The allowed values are @AGENT@ or @END_USER@. |
| `topicId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/communityTopics/{topicId}/dissociateTags`

**Dissociate tags from topic**

This API removes quick access/reference tags from a forum topic.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `topicId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `tags` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/communityTopics/unmoderate`

**Unmoderate community topics**

This API unmoderate the moderated forum topics.The comments that are posted during moderation will be displayed to all users without under going any review.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `topicIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/community/markAllTopicsAsSpam`

**Report multiple topics as spam**

This API marks multiple forum topics as spam.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `reason` | string (nullable) | **yes** | Reason for marking the topic as spam; maxLength 1000 |
| `topicIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/communityTopics/{topicId}/unlock`

**Unlock community topic**

This API helps unlock a forum topic, so that further user actions can be performed.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `topicId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/communityTopics/saveDraft`

**Draft community topic**

This API saves a draft of a forum topic.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `permalink` | string (nullable) | no | permalink of the topic to be created; maxLength 100 |
| `isSticky` | boolean (nullable) | no | Key that defines whether the topic must be pinned to the topics list page or not |
| `categoryId` | string\|integer (nullable) | no | ID of the community category in which the topic must be posted |
| `content` | string (nullable) | no | Body content of the topic; maxLength 50000 |
| `notifyMe` | boolean (nullable) | no | Key that defines whether the creator of the topic must be notified about further user actions on the topic or not |
| `tags` | array (nullable) | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/communityModeration/topics`

**List topics pending moderation**

This API lists a particular number of forum topics that are pending moderation, based on the limit defined.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `limit` | query | no | Number of topics to list |
| `from` | query | no | Index number, starting from which the topics must be listed |
| `categoryId` | query | **yes** | ID of the community category from which the topics must be fetched |
| `status` | query | **yes** | Moderation status of the topics. Values allowed are: @AWAITINGAPPROVAL@, @SPAM@, and @TRASHED@. |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/communityTopics/{topicId}/participants`

**List topic participants**

This API lists a particular number of users who participated in a forum topic, based on the limit defined.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `limit` | query | no | Number of users to list |
| `from` | query | no | Index number, starting from which the users must be listed |
| `userType` | query | no | Filters based on the type of the user who follows it. The allowed values are @AGENT@ or @END_USER@. |
| `topicId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/communityTopics/{topicId}/unfollow`

**Unfollow community topic**

This API enables users to unfollow a topic.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `topicId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/communityTopics/moveToTrash`

**Trash unmoderated community topics**

This API trashes forum topics that are yet to be moderated for publishing. 

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `topicIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/communityTopics/count`

**Get community Topics Views Count**

This API fetches the total count of the topics based on the selected view.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `viewId` | query | **yes** | ID of a view for which you need to get the count |
| `label` | query | no | Status label by which topics must be filtered. The value of this key varies according to the topic type. Values allowed are: @NOSTATUS@, @NE |
| `type` | query | no | Type of topics to list. Values allowed are: @ANNOUNCEMENT@, @DISCUSSION@, @IDEA@, @PROBLEM@, and @QUESTION@. |
| `tagName` | query | no | Tag by which topics must be filtered |
| `categoryId` | query | **yes** | ID of the community category from which the topics must be fetched |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/communityTopics/{topicId}/unlike`

**Unlike topic**

This API enables users to unlike a topic.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `topicId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/communityTopicTypes`

**Get topic types**

This API fetches the topic types defined in the user community of your help desk portal.


### PATCH `/api/v1/communityTopicTypes`

**Update topic type preferences**

This API helps set the default topic type and enable/disable other topic types in the user community.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `defaultTopicType` | string (nullable) | **yes** | Topic type to set as the default option in the user community. Values allowed are: @DISCUSSION@, @IDEA@, @PROBLEM@, and @QUESTION@.; maxLength 100; enum: QUESTION, IDEA, PROBLEM, DISCUSSION |
| `enabledTopicTypes` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/communityTopics/{topicId}/follow`

**Follow community topic**

This API enables users to follow a topic.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `topicId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/communityTopics/{topicId}/moderate`

**Moderate community topic**

This API allows to set the forum topics as moderate. The comments that are posted during moderation will not be displayed to users and await for the review.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `topicId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/communityTopics/{topicId}/move`

**Move a community topic**

This API moves a forum topic from one community category to another.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `topicId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `categoryId` | string\|integer (nullable) | **yes** | ID of the community category |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/communityTopicByPermalink`

**Get community topic by permalink**

This API fetches a forum topic, based on the permalink in the API request.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Additional information related to the topics. Values allowed are: @seo@, @featuredImage@ and @participantsCount@. |
| `permalink` | query | **yes** | permalink of the topic |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/communityTopics/restore`

**Restore trashed topics**

This API restores topics from trash. 

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `topicIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/communityModeratedTopics`

**List moderated community topics**

This API lists a particular number of moderated topics, based on the limit defined.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `limit` | query | no | Number of topics to list |
| `from` | query | no | Index number, starting from which the topics must be listed |
| `categoryId` | query | no | ID of the community category from which the topics must be fetched |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/communityUsers/{userId}/topics`

**List community topics by user**

This API lists a particular number of topics by a user, based on the limit defined.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `limit` | query | no | Number of topics to list |
| `from` | query | no | Index number, starting from which the topics must be listed |
| `startTime` | query | no | Starting time of the time range in which the topics should have been created. The value must be expressed according to the GMT time zone. |
| `endTime` | query | no | Ending time of the time range in which the topics should have been created. The value must be expressed according to the GMT time zone. |
| `type` | query | no | Type of topics to list. Values allowed are: @ANNOUNCEMENT@, @DISCUSSION@, @IDEA@, @PROBLEM@, and @QUESTION@. |
| `categoryId` | query | no | ID of the community category from which the topics must be fetched |
| `userId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/communityTopics/{topicId}/voters`

**List community topic voters**

This API lists a particular number of users who voted in a forum topic, based on the limit defined.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `limit` | query | no | Number of users to list |
| `from` | query | no | Index number, starting from which the users must be listed |
| `userType` | query | no | Filters based on the type of the user who follows it. The allowed values are @AGENT@ or @END_USER@. |
| `topicId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/communityTopics/{topicId}/like`

**Like community topic**

This API enables users to like a topic.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `topicId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/communityMyDraftedTopics`

**List all Drafted community Topics**

This API List all Drafted Topics of the current User

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `limit` | query | no | Number of topics to list |
| `from` | query | no | Index number, starting from which the topics must be listed |
| `type` | query | no | Type of topics to list. Values allowed are: @ANNOUNCEMENT@, @DISCUSSION@, @IDEA@, @PROBLEM@, and @QUESTION@. |
| `categoryId` | query | no | ID of the community category from which the topics must be fetched |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/communityTopics/{topicId}/publishDraft`

**Publish community topic draft**

This API publishes the draft of a forum topic.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `topicId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `mailTo` | array (nullable) | no | — |
| `permalink` | string (nullable) | no | permalink of the topic to be created; maxLength 100 |
| `isSticky` | boolean (nullable) | no | Key that defines whether the topic must be pinned to the topics list page or not |
| `categoryId` | string\|integer (nullable) | no | ID of the community category in which the topic must be posted |
| `content` | string (nullable) | no | Body content of the topic; maxLength 50000 |
| `notifyMe` | boolean (nullable) | no | Key that defines whether the creator of the topic must be notified about further user actions on the topic or not |
| `tags` | array (nullable) | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

