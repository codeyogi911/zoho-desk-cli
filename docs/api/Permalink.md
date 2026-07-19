# Permalink

Source: [`v1.0/Permalink.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/Permalink.json) @ `master`

### GET `/api/v1/communityTopics/permalink/availability`

**Check Permalink Availability**

API to check whether the given permalink is available

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `permalink` | query | **yes** | Permalink for which the availablilty need to be checked |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/communityTopics/{topicId}/permalinks`

**Get Topic Permalinks**

API to get all permalinks of a topic

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `topicId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/communityTopics/{topicId}/permalinks`

**Update Topic Permalinks**

API to update all permalinks of a topic

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `topicId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `primaryPermalink` | string (nullable) | **yes** | holds the primary permalink of a topic; maxLength 100 |
| `secondaryPermalink` | array (nullable) | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

