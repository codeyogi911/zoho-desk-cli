# User

Source: [`v1.0/User.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/User.json) @ `master`

### GET `/api/v1/users/{userId}`

**Get User Details**

This API fetches the details of a particular help center user.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `userId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/users/{userId}`

**Update User Details**

This API helps update the details of a particular help center user. 

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `userId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `email` | array (nullable) | no | — |
| `status` | string (nullable) | no | Activation status of the user. Values supported are @ACTIVE@ and @DISABLED@.; maxLength 100; enum: ACTIVE, DISABLED, DELETED |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/users/{userId}/groups/associate`

**Associate Groups To Users**

This API adds a user to the groups specified.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `userId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `groups` | $ref | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/users/{userId}/labels`

**Get User Labels**

This API lists a particular number of labels associated with a user, based on the limit defined.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `userId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/users/{userId}/labels/remove`

**Remove Labels From User**

This API removes the labels you specify from a particular user.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `userId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/users/{userId}/groups/dissociate`

**Delete Groups From Users**

This API removes a user from the groups specified.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `userId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/users/{userId}/anonymize`

**Delete End User**

This API permanently deletes all identifying information about a user from your help center.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `userId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `anonymizedName` | string (nullable) | no | Display name of the user in tickets and community topics after anonymization; maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/users`

**Get Users**

This API lists a particular number of help center users, based on the limit defined. It also helps you search for specific users.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Additional information related to the user. Value allowed is @count@. |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/users/{userId}/labels/assign`

**Assign Labels To User**

This API assigns the labels you specify to a particular user. 

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `userId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `labels` | $ref | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/users/{userId}/groups`

**Get User Groups**

This API lists a particular number of user groups in a help center, based on the limit defined.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `userId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

