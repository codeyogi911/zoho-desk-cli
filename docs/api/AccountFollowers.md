# AccountFollowers

Source: [`v1.0/AccountFollowers.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/AccountFollowers.json) @ `master`

### POST `/api/v1/accounts/{accountId}/removeFollowers`

**Remove account followers**

This API removes one or more users from the followers list of an account

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `accountId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `followerIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/accounts/{accountId}/addFollowers`

**Add account followers**

This API adds one or more users to the followers list of an account

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `accountId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `followerIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/accounts/{accountId}/followers`

**Get account followers**

This API fetches the list of users following an account.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `accountId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

