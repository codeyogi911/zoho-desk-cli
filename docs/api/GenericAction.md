# GenericAction

Source: [`v1.0/GenericAction.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/GenericAction.json) @ `master`

### POST `/api/v1/actions/{id}/execute`

**Execute Action**

This API executes an action with the given input values.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `id` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `executionType` | string (nullable) | no | Specifies the type of action execution. The allowed values are SYNC and ASYNC.; maxLength 100; enum: SYNC, ASYNC |
| `actionParamMappings` | $ref | **yes** | — |
| `moduleId` | string\|integer (nullable) | **yes** | ID of the module to which the entities belong. It could be a system or custom module. |
| `entityIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

