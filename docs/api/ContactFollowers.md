# ContactFollowers

Source: [`v1.0/ContactFollowers.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/ContactFollowers.json) @ `master`

### POST `/api/v1/contacts/{contactId}/removeFollowers`

**Remove contact followers**

This API removes one or more users from the followers list of a contact.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `contactId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `followerIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/contacts/{contactId}/addFollowers`

**Add contact followers**

This API adds one or more users to the followers list of a contact.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `contactId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `followerIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/contacts/{contactId}/followers`

**Get contact followers**

This API fetches the list of users following a contact.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `contactId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

