# Profile

Source: [`v1.0/Profile.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/Profile.json) @ `master`

### GET `/api/v1/myProfile`

**Get my profile details**

This API fetches the configuration details and permissions defined for the profile of the currently logged in user.


### GET `/api/v1/profiles/{profileId}`

**Get profile**

This API fetches the details of a particular profile.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `profileId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/profiles/{profileId}`

**Update profile**

This API updates the details of an existing profile.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `profileId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `permissions` | $ref | no | — |
| `name` | string (nullable) | **yes** | maxLength 50 |
| `description` | string (nullable) | no | maxLength 32000 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/profiles/count`

**Get profile count**

This API fetches the number of profiles configured in your help desk.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `default` | query | no |  Key that denotes whether the profiles must be default profiles or custom profiles |
| `visible` | query | no | Key that filters profiles according to their visibility in the UI |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/lightAgentProfile`

**Get light agent profile**

This API fetches the different permissions configured for the light agent profile.


### POST `/api/v1/profiles/{profileId}/clone`

**Clone profile**

This API replicates an existing profile.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `profileId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `name` | string (nullable) | **yes** | maxLength 50 |
| `description` | string (nullable) | **yes** | maxLength 32000 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/profiles/{profileId}/delete`

**Delete profile**

This API deletes a profile from your help desk.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `profileId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `transferToProfileId` | string\|integer (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/profiles`

**List profiles**

This API lists a particular number of user profiles, based on the limit specified.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `default` | query | no |  Key that denotes whether the profiles must be default profiles or custom profiles |
| `visible` | query | no | Key that filters profiles according to their visibility in the UI |
| `searchStr` | query | no | String to search for profile by name or description. The string must contain at least one character. Three search methods are supported: 1)  |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/myProfilePermissions`

**Get my profile permissions**

This API fetches the permissions associated with the profile of the currently logged in user.


### GET `/api/v1/profiles/{profileId}/agents`

**List agents by profile**

This API lists agents mapped to a particular profile.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `active` | query | no | Activation status of the agents to list |
| `confirmed` | query | no | Confirmation status of the agents to list |
| `profileId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

