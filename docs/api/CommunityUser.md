# CommunityUser

Source: [`v1.0/CommunityUser.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/CommunityUser.json) @ `master`

### GET `/api/v1/communityUsers/{userId}`

**Get community user details**

This API fetches the details of an user from the community.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `userId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/communityUsers/{userId}`

**Update user status in community**

This API updates the moderation status of end-users in the user community.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `userId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `isModerated` | boolean (nullable) | **yes** | Key that defines whether the user is moderated or not |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/communityUsers/{userId}/followers`

**List followers of community user**

This API lists followers of a user, based on the limit defined.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `limit` | query | no | Number of followers to list |
| `from` | query | no | Index number, starting from which the followers must be listed |
| `userId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/communityUsers/unmoderate`

**Unmoderate community users**

This API disables moderation for end-users in the user community. 

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `userIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/communityModeratedUsers`

**List moderated community users**

This API lists a particular number of moderated end-users, based on the limit defined. 

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `limit` | query | no | Number of followers to list |
| `from` | query | no | Index number, starting from which the followers must be listed |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/communityUsers/{userId}/follow`

**Follow community user**

This API helps to follow users.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `userId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/communityUsers/{userId}/unfollow`

**Unfollow community user**

This API helps to unfollow users.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `userId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

