# Import

Source: [`v1.0/Import.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/Import.json) @ `master`

### POST `/api/v1/importMappings`

**Get Import Mappings**

This API fetches entity id's for given external ids your help desk portal.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `scopeId` | string (nullable) | **yes** | maxLength 100 |
| `module` | string (nullable) | **yes** | maxLength 100; enum: accounts, contacts, tickets, tasks, calls, events, threads, ticketComments |
| `externalIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/imports/{importId}`

**Get Import**

This API fetches a single import info from your help desk portal.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `importId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/imports`

**Create Import**

This API add a import entry under a given scope in your help desk portal.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `scopeId` | string (nullable) | **yes** | maxLength 100 |
| `data` | $ref | **yes** | — |
| `runAutomation` | boolean (nullable) | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

