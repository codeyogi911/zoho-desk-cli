# Badge

Source: [`v1.0/Badge.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/Badge.json) @ `master`

### GET `/api/v1/badges`

**List badges**

This API lists a particular number of default and custom badges, based on the limit defined.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `limit` | query | no | Number of badges to list |
| `from` | query | no | Index number starting from which the badges must be listed |
| `type` | query | no | Type of badge: default or custom |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/users/{userId}/badges`

**List User badges**

This API lists user's default and custom badges, based on the limit defined.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `limit` | query | no | Number of badges to list |
| `from` | query | no | Index number starting from which the badges must be listed |
| `sortBy` | query | no | Sort by the @createdTime@ attribute. The default sorting order is ascending. A @-@ prefix denotes descending order of sorting. |
| `startTime` | query | no | Start time should be in GMT time zone |
| `endTime` | query | no | End time should be in GMT time zone |
| `userId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/users/{userId}/badges/associate`

**Add Badges to a user**

This API adds specified badges to user.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `userId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `badgeIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/users/{userId}/badges/dissociate`

**Remove Badges from user**

This API removes specified badges from the users.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `userId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `badgeIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

