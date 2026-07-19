# Role

Source: [`v1.0/Role.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/Role.json) @ `master`

### GET `/api/v1/roles/{roleId}`

**Get role**

This API fetches the details of a particular role.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `roleId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/roles/{roleId}`

**Update role**

This API updates details of an existing role.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `roleId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `shareDataWithPeers` | boolean (nullable) | no | — |
| `name` | string (nullable) | no | maxLength 100 |
| `description` | string (nullable) | no | maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/rolesByIds`

**List roles by role IDs**

This API lists details of the roles whose IDs are passed in the API request.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `roleIds` | query | **yes** | Comma separated role ids. Maximum allowed count is 50 |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/personalRole`

**Get personal role**

This API fetches the details of the personal role configured in your help desk. Agents with personal role can view only the tickets assigned to them and unassigned tickets.


### GET `/api/v1/roles/count`

**Get role count**

This API fetches the number of roles configured in your help desk.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `isDefault` | query | no | Key that denotes whether the roles must be default roles or custom roles |
| `isVisible` | query | no | Key that filters roles according to their visibility in the UI |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/roles/{roleId}/agents`

**List agents by role**

This API lists agents mapped to a particular role.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `roleId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/roles/{roleId}/delete`

**Delete role**

This API deletes a role from your help desk.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `roleId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `transferToRoleId` | string\|integer (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/roles`

**List roles**

This API lists a particular number of roles, based on the limit specified.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `isDefault` | query | no | Key that denotes whether the roles must be default roles or custom roles |
| `searchStr` | query | no | String to search for roles by name or description. The string must contain at least one character. Three search methods are supported: 1) st |
| `limit` | query | no | Number of roles to display. The default value is 15 and the maximum value allowed is 500. |
| `from` | query | no | Index number, starting from which the roles must be listed |
| `isVisible` | query | no | Key that filters roles according to their visibility in the UI |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/roles`

**Create role**

This API creates a role in your help desk.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `reportsTo` | string\|integer (nullable) | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

