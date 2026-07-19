# Label

Source: [`v1.0/Label.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/Label.json) @ `master`

### GET `/api/v1/labels/{labelId}/users`

**List users under a label**

This API lists a particular number of users under a label, based on the limit defined.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `limit` | query | no | Number of users to list. The default value is 50 and the maximum value allowed is 100 |
| `searchBy` | query | no | Search keyword to use for finding a particular user. The keyword must contain at least two characters. |
| `from` | query | no | Index number, starting from which the users must be fetched. The default value is 1.  |
| `sortBy` | query | no | Key that sorts the list of users by a specific attribute: -(@assignedTime@) |
| `labelId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/labels`

**List labels**

This API lists a particular number of labels, based on the limit defined. 

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `limit` | query | no | Number of users to list. The default value is 50 and the maximum value allowed is 100 |
| `searchBy` | query | no | Search keyword to use for finding a particular user. The keyword must contain at least two characters. |
| `from` | query | no | Index number, starting from which the users must be fetched. The default value is 1.  |
| `sortBy` | query | no | Key that sorts the list of labels by a particular attribute: -(@createdTime@ or @modifiedTime@, or @name@) |
| `helpCenterId` | query | no | ID of the help center from which the labels must be fetched |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/labels`

**Create label**

This API creates a label in your help center.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `helpCenterId` | string\|integer (nullable) | no | ID of the help center in which the label must be created |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/labels/{labelId}`

**Get details of label**

This API fetches the details of a particular label.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `labelId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### DELETE `/api/v1/labels/{labelId}`

**Delete label**

This API deletes a label from your help center.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `labelId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/labels/{labelId}`

**Update label**

This API helps update the details of a label.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `labelId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `preferences` | $ref | no | — |
| `name` | string (nullable) | no | Name of the label; maxLength 100 |
| `logoId` | string\|integer (nullable) | no | ID of the logo set for the label |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/labels/{labelId}/users/add`

**Assign label to users**

This API assigns a particular label to multiple users.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `labelId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `userIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/labels/{labelId}/users/remove`

**Remove users under a label**

This API removes all users under a particular label. 

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `labelId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `userIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

