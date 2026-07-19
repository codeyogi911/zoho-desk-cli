# Module

Source: [`v1.0/Module.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/Module.json) @ `master`

### GET `/api/v1/organizationModules/{moduleId}`

**Get Module**

This API fetches a single Module

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `moduleId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PUT `/api/v1/organizationModules/{moduleId}`

**Update Module**

The API updates a Module.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `moduleId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `description` | string (nullable) | no | maxLength 100 |
| `profileIds` | array (nullable) | **yes** | — |
| `pluralLabel` | string (nullable) | **yes** | maxLength 100 |
| `departmentIds` | array (nullable) | **yes** | — |
| `singularLabel` | string (nullable) | **yes** | maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/myAccessibleModules`

**Get Modules Accessible To Current User Profile**

The API fetches a list of modules that are accessible to the current user profile.


### GET `/api/v1/modules`

**Get modules**

The API fetches all the modules available in Zoho Desk. <br></br> <b> This API is <code>deprecated</code>, use <i>api/v1/organizationModules</i> api for fetching modules.</b>

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `featureFlags` | header | no | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/organizationModules`

**Get Modules**

The API fetches all the modules.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `featureFlags` | header | no | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/organizationModules`

**Create Module**

The API creates a Custom Module. <a href='https://help.zoho.com/portal/en/kb/desk/customization/modules/articles/creating-custom-modules' target='_blank'>Custom Module</a> allows users to organize, store, and manage specific types of data tailored to meet unique business requirements.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `description` | string (nullable) | no | maxLength 100 |
| `profileIds` | array (nullable) | **yes** | — |
| `isDeptSpecific` | boolean (nullable) | **yes** | — |
| `pluralLabel` | string (nullable) | **yes** | maxLength 100 |
| `departmentIds` | array (nullable) | **yes** | — |
| `singularLabel` | string (nullable) | **yes** | maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/{customModuleApiName}/count`

**Get Custom Module Record Count **

This API fetches the number of records.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `viewId` | query | **yes** | ID of the view from which the record count needs to be fetched. |
| `customModuleApiName` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

