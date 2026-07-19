# Layout

Source: [`v1.0/Layout.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/Layout.json) @ `master`

### GET `/api/v1/layouts`

**Get Layouts**

This API lists all the layouts configured for a module.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `module` | query | **yes** |  Name of the module whose layouts must be fetched. The allowed values are !@tickets, contacts, accounts, calls, events, tasks, timeEntry, pr |
| `departmentId` | query | no | ID of the department in which the layouts are configured |
| `id` | query | no | ID of the layout |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/layouts`

**Create Layout**

This API creates the layout

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `skipDeptAccessValidation` | boolean (nullable) | **yes** | Key that returns if the layout is common to all profiles of the organisation and not specific to the department |
| `departmentId` | string\|integer (nullable) | **yes** | ID of department in which the layout is configured |
| `layoutDisplayName` | string (nullable) | **yes** | Display Name of the layout in HelpCenter; maxLength 100 |
| `module` | string (nullable) | **yes** | mdoule name; maxLength 100; enum: tickets, contacts, accounts, tasks, calls, events, timeEntry, contracts |
| `isDefaultLayout` | boolean (nullable) | **yes** | Key that returns if the layout is the default layout in the module |
| `sections` | $ref | **yes** | — |
| `layoutName` | string (nullable) | **yes** | Name of the layout; maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/layouts/standardLayoutFormat`

**Get Standard Layout Format**

This Api provides the standrd layout format for the given module with organisations fields that can be used for create layout

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `module` | query | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/layouts/{layoutId}/clone`

**Clone Layout**

This API creates new Layout by cloning existing layout.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `layoutId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `skipDeptAccessValidation` | boolean (nullable) | no | — |
| `layoutDisplayName` | string (nullable) | no | maxLength 100 |
| `departmentId` | string\|integer (nullable) | no | — |
| `isDefaultLayout` | string (nullable) | no | maxLength 100; enum: false |
| `layoutDesc` | string (nullable) | no | maxLength 100 |
| `layoutName` | string (nullable) | **yes** | maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/layouts/{layoutId}/fields/{fieldId}/value`

**Export PickList Values**

This api behaves as below <br> (i)When Query param _fileType_=_CSV_ is passed the picklist values gets downloaded in csv file with _*fieldlabel*_ as its name <br> (ii) When header param is not passed _empty 200_ response 

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `fileType` | query | no | Export Format in which format should be shown.This value can be @CSV@ |
| `layoutId` | path | **yes** | — |
| `fieldId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/layouts/{layoutId}/deactivate`

**Deactivate Layout**

This Api deactivates existing layout

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `layoutId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `transferToLayoutId` | string\|integer (nullable) | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/layouts/{layoutId}`

**Get Layout**

This API fetches a layout configured for a module

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `layoutId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### DELETE `/api/v1/layouts/{layoutId}`

**Delete Layout**

 This API deletes a layout

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `layoutId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/layouts/{layoutId}`

**Update Layout**

This API updates details of an existing layout.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `layoutId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `skipDeptAccessValidation` | boolean (nullable) | **yes** | Key that returns if the layout is common to all profiles of the organisation and not specific to the department |
| `departmentId` | string\|integer (nullable) | **yes** | ID of department in which the layout is configured |
| `layoutDisplayName` | string (nullable) | no | Display Name of the layout in HelpCenter; maxLength 100 |
| `module` | string (nullable) | **yes** | mdoule name; maxLength 100; enum: tickets, contacts, accounts, tasks, calls, events, timeEntry, contracts |
| `isDefaultLayout` | boolean (nullable) | **yes** | Key that returns if the layout is the default layout in the module |
| `sections` | $ref | **yes** | — |
| `layoutName` | string (nullable) | **yes** | Name of the layout; maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/layouts/{layoutId}/activate`

**Activate Layout**

This api activates the deactivated Layout.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `layoutId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/layouts/{layoutId}/fields/{fieldId}/cloneFieldsInLayout`

**Clone Fields to other Layouts**

This API is to clone a field to other layouts.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `layoutId` | path | **yes** | — |
| `fieldId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `layoutIds` | $ref | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/layouts/{layoutId}/profiles`

**Get Layout Profiles**

This api returns the profiles associated with a layout

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `layoutId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/layouts/{layoutId}/profiles`

**Associate Profiles To Layout**

This api Associates the given profiles to the layout

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `layoutId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `layoutProfileIds` | $ref | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/myForm`

**Get My Form**

This API fetches details of a layout, based on the profile of the current user.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `layoutId` | query | **yes** | ID of the layout |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/layouts/{layoutId}/replaceValues`

**Replace PickList Value**

This API replaces the old value with the new value for the PickList field type in all existing records only.<p><b>Note</b>: When a value that does not exist in the PickList values is provided as new value, then this API will create the new value without deleting the old one.</p>

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `layoutId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `newValue` | string (nullable) | **yes** | maxLength 120 |
| `oldValue` | string (nullable) | **yes** | maxLength 120 |
| `fieldId` | string\|integer (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### PATCH `/api/v1/layouts/{layoutId}/fields/{fieldId}`

**Update Layout Field**

This API updates details of a field in the layout.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `isMandatory` | query | **yes** | — |
| `layoutId` | path | **yes** | — |
| `fieldId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `allowedValues` | array (nullable) | **yes** | — |
| `defaultValue` | string (nullable) | **yes** | maxLength 120 |
| `sortBy` | string (nullable) | **yes** | maxLength 100; enum: alphabetical, userDefined |
| `isMandatory` | boolean (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/layouts/{layoutId}/fields/{fieldId}/unassociate`

**Remove Field From Layout**

This API is to remove fields from a layout.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `layoutId` | path | **yes** | — |
| `fieldId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

