# Community

Source: [`v1.0/Community.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/Community.json) @ `master`

### GET `/api/v1/communityTopics/{topicId}/attachments/{attachmentId}/content`

**Get community topic attachment**

This API fetches a file attachment from a topic.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `topicId` | path | **yes** | — |
| `attachmentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/communityTopics/{topicId}/voters/trend`

**Topic voters trend**

To get trend of voters of a topic

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `startTime` | query | no | Starting time of the time range for which the statistics should be fetched. The value must be expressed according to the GMT time zone. |
| `endTime` | query | no | Ending time of the time range for which the statistics should be fetched. The value must be expressed according to the GMT time zone. |
| `topicId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/communityTopics/{topicId}/moveToTrash`

**Trash community topic**

This API moves a forum topic to trash of your help desk portal.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `topicId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/communityTopics/{topicId}/replies/{replyId}/attachments/{attachmentId}/content`

**Get community topic reply attachment**

This API fetches a file attachment from a reply to a topic comment.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `topicId` | path | **yes** | — |
| `replyId` | path | **yes** | — |
| `attachmentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/communityTopics/{topicId}/lock`

**Lock community topic**

This API helps lock a forum topic, so that further user actions are restricted.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `topicId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/communityTopics/{topicId}/comments/{commentId}/attachments/{attachmentId}/content`

**Get community topic comment attachment**

This API fetches a file attachment from a topic comment.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `topicId` | path | **yes** | — |
| `commentId` | path | **yes** | — |
| `attachmentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

