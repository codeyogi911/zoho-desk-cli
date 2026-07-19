# LayoutRules

Source: [`v1.0/LayoutRules.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/LayoutRules.json) @ `master`

### GET `/api/v1/layouts/{layoutId}/layoutRules/{layoutRuleId}`

**Get Layout Rule**

This API fetches a single rule from your help desk layout.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `layoutRuleId` | path | **yes** | — |
| `layoutId` | path | **yes** | Get the rules of the layout |
| _(1 cross-file ref not inlined)_ | | | |


### DELETE `/api/v1/layouts/{layoutId}/layoutRules/{layoutRuleId}`

**Delete Layout Rule**

This API deletes a layout rule created for a field from a layout.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `layoutRuleId` | path | **yes** | — |
| `layoutId` | path | **yes** | Get the rules of the layout |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/layouts/{layoutId}/layoutRules/{layoutRuleId}`

**Update Layout Rule**

This API updates the details of an existing layout rule in a particular layout.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `layoutRuleId` | path | **yes** | — |
| `layoutId` | path | **yes** | Get the rules of the layout |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `displayLabel` | string (nullable) | no | maxLength 200 |
| `modifiedTime` | string (nullable) | no | maxLength 100 |
| `fieldConditions` | $ref | **yes** | — |
| `fieldName` | string (nullable) | **yes** | maxLength 100 |
| `description` | string (nullable) | **yes** | maxLength 65535 |
| `systemGenerated` | boolean (nullable) | no | — |
| `layoutId` | string\|integer (nullable) | **yes** | — |
| `executeInHelpCentre` | boolean (nullable) | no | — |
| `createdBy` | string\|integer (nullable) | no | — |
| `name` | string (nullable) | **yes** | maxLength 100 |
| `createdTime` | string (nullable) | no | maxLength 100 |
| `modifiedBy` | string\|integer (nullable) | no | — |
| `status` | string (nullable) | no | maxLength 100; enum: active, deactive |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/layouts/{layoutId}/layoutRules`

**Create Layout Rule**

This API creates a rule for a field in a layout.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `layoutId` | path | **yes** | Get the rules of the layout |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `displayLabel` | string (nullable) | no | maxLength 200 |
| `modifiedTime` | string (nullable) | no | maxLength 100 |
| `fieldConditions` | $ref | **yes** | — |
| `fieldName` | string (nullable) | **yes** | maxLength 100 |
| `description` | string (nullable) | **yes** | maxLength 65535 |
| `systemGenerated` | boolean (nullable) | no | — |
| `layoutId` | string\|integer (nullable) | **yes** | — |
| `executeInHelpCentre` | boolean (nullable) | no | — |
| `createdBy` | string\|integer (nullable) | no | — |
| `name` | string (nullable) | **yes** | maxLength 100 |
| `createdTime` | string (nullable) | no | maxLength 100 |
| `modifiedBy` | string\|integer (nullable) | no | — |
| `status` | string (nullable) | no | maxLength 100; enum: active, deactive |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/layoutRules`

**Get Layout Rules**

This API lists all the rules configured for a department/layout.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `searchString` | query | no | Get the rules that have this search term |
| `executeInHelpCentre` | query | no | Get the rules that can be executed in help centre |
| `departmentId` | query | **yes** | Get the rules of the department |
| `module` | query | **yes** | Name of the module for which you want to fetch the layout rules. Allowed values are tickets, contacts, accounts, tasks, timeEntry, contracts |
| `limit` | query | no | Number of rules to be fetched. Default is 50 |
| `from` | query | no | Index number, starting from which the rules must be fetched |
| `layoutId` | path | **yes** | Get the rules of the layout |
| `activeRules` | query | no | Get the rules that are active in the layout |
| _(1 cross-file ref not inlined)_ | | | |

