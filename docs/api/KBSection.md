# KBSection

Source: [`v1.0/KBSection.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/KBSection.json) @ `master`

### POST `/api/v1/kbSections`

**Create a KB section**

This API creates a section in your helpdesk

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `parentCategoryId` | string\|integer (nullable) | no | Parent id (either section or rootCategoryId) below which we need to create a section |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/kbSections/{sectionId}`

**Get a KB section**

This API fetches a section in your helpdesk

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `sectionId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/kbSections/{sectionId}`

**Update a KB section**

This API updates a section in your helpdesk

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `sectionId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `visibility` | string (nullable) | no | Visibility of the section. Values allowed are !@AGENTS@!, !@GROUP_USERS@!, !@ALL_USERS@!,!@PRIVATE_IP@!,!@NONE@! ; maxLength 100; enum: ALL_USERS, AGENTS, GROUP_USERS, PRIVATE_IP, NONE |
| `translations` | $ref | no | — |
| `groupIds` | array (nullable) | no | — |
| `name` | string (nullable) | no | Section Name; maxLength 100 |
| `ipAddresses` | array (nullable) | no | — |
| `status` | string (nullable) | no | Status of the section; maxLength 100; enum: SHOW_IN_HELPCENTER, HIDE_IN_HELPCENTER |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

