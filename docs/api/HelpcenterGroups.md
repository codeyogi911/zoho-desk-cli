# HelpcenterGroups

Source: [`v1.0/HelpcenterGroups.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/HelpcenterGroups.json) @ `master`

### GET `/api/v1/groups/{groupId}/users`

**List users in a group**

This API lists a particular number of users in a group, based on the limit defined.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `groupId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/groups/{groupId}`

**Get details of group**

This API fetches the details of a particular user group.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `groupId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### DELETE `/api/v1/groups/{groupId}`

**Delete helpcenter user group**

This API deletes a user group from your help center.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `groupId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/groups/{groupId}`

**Update group**

This API helps update the details of a user group.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `groupId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `name` | string (nullable) | no | Name of the group; maxLength 100 |
| `description` | string (nullable) | no | A brief description of the group; maxLength 100 |
| `logoId` | string\|integer (nullable) | no | ID of the logo to associate with the group |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/groups/{groupId}/users/remove`

**Remove users from group**

This API removes particular users from a group. 

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `groupId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `userIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/groups`

**List helpcenter groups**

This API lists a particular number of groups, based on the limit defined.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `limit` | query | no | Number of groups to list. The default value and the maximum value allowed is 50. |
| `searchBy` | query | no | Search keyword to use for finding a particular group The keyword must contain at least two characters. Three types of search are supported:  |
| `from` | query | no | Index number, starting from which the groups must be fetched. The default value is 1.  |
| `sortBy` | query | no | Key that sorts the list of groups by a particular attribute: -(@createdTime@, @modifiedTime@, @name@, or @count@) |
| `helpCenterId` | query | no | ID of the help center from which the resource must be fetched |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/groups`

**Create user groups**

This API creates a user group in your help center.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `name` | string (nullable) | **yes** | Name of the group; maxLength 100 |
| `description` | string (nullable) | no | A brief description of the group; maxLength 100 |
| `helpCenterId` | string\|integer (nullable) | **yes** | ID of the help center in which the group must be created |
| `logoId` | string\|integer (nullable) | no | ID of the logo to associate with the group |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/groups/{groupId}/users/add`

**Add users to group**

This API adds users to a particular group.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `groupId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `labelIds` | array (nullable) | no | — |
| `groupIds` | array (nullable) | no | — |
| `users` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

