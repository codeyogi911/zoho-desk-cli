# blueprints

Source: [`v1.0/blueprints.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/blueprints.json) @ `master`

### GET `/api/v1/blueprints`

**List all blueprints in a department**

To get all blueprints in a specific department

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `departmentId` | query | no | Department for which the blueprints are listed |
| `module` | query | **yes** | module of the blueprints to be listed |
| `status` | query | no | To get blueprints by status, allowed values are @ACTIVE@ ,@INACTIVE@ and @DRAFT@ |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/blueprints`

**Create Blueprint**

To create a blueprint

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `criteria` | $ref | no | — |
| `departmentId` | string\|integer (nullable) | **yes** | — |
| `module` | string (nullable) | **yes** | maxLength 100; enum: tickets |
| `description` | string (nullable) | no | maxLength 100 |
| `dynamicTransOwnerType` | string (nullable) | no | maxLength 100; enum: ACTIVE, INACTIVE |
| `type` | string (nullable) | **yes** | maxLength 100; enum: NON_CONTINUOUS, CONTINUOUS |
| `transitions` | $ref | **yes** | — |
| `layoutId` | string\|integer (nullable) | **yes** | — |
| `states` | $ref | **yes** | — |
| `chartData` | $ref | **yes** | — |
| `strictModeConfig` | $ref | no | — |
| `name` | string (nullable) | **yes** | maxLength 60 |
| `connections` | $ref | **yes** | — |
| `fieldId` | string\|integer (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/blueprints/reorder`

**Reorder blueprints**

To reorder blueprints in a specific department

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `departmentId` | query | no | Department for which the blueprints are listed |
| `module` | query | **yes** | module of the blueprints to be listed |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `ids` | $ref | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/tickets/{ticket_id}/blueprint`

**Get Applied Blueprint details of ticket for a user**

To get the applied blueprint details of a ticket

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Meta information related to the transition owners. Values allowed are: @transitionOwnerAgents@, @transitionOwnerTeams@, @transitionOwnerDept |
| `ticket_id` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/blueprints/{blueprint_id}`

**Get Blueprint Details**

To get a specific blueprint details

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `blueprint_id` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### DELETE `/api/v1/blueprints/{blueprint_id}`

**Delete Blueprint**

To delete a specific blueprint

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `blueprint_id` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/blueprints/{blueprint_id}`

**Update a blueprint**

To update an existing blueprint

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `blueprint_id` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `orderNumber` | string\|integer (nullable) | no | — |
| `criteria` | $ref | no | — |
| `departmentId` | string\|integer (nullable) | no | — |
| `module` | string (nullable) | no | maxLength 100; enum: tickets |
| `description` | string (nullable) | no | maxLength 100 |
| `dynamicTransOwnerType` | string (nullable) | no | maxLength 100; enum: ACTIVE, INACTIVE |
| `active` | boolean (nullable) | no | — |
| `type` | string (nullable) | no | maxLength 100; enum: NON_CONTINUOUS, CONTINUOUS |
| `transitions` | $ref | no | — |
| `layoutId` | string\|integer (nullable) | no | — |
| `states` | $ref | no | — |
| `layout` | $ref | no | — |
| `chartData` | $ref | no | — |
| `strictModeConfig` | $ref | no | — |
| `createdBy` | string\|integer (nullable) | no | — |
| `draft` | boolean (nullable) | no | — |
| `name` | string (nullable) | no | maxLength 60 |
| `modifiedBy` | string\|integer (nullable) | no | — |
| `id` | string\|integer (nullable) | no | — |
| `modifiedTimeInMillis` | string\|integer (nullable) | no | — |
| `createdTimeInMillis` | string\|integer (nullable) | no | — |
| `connections` | $ref | no | — |
| `fieldId` | string\|integer (nullable) | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/blueprints/{blueprint_id}/revoke`

**Revoke Blueprint from Blueprint Level**

To revoke all entities from a particular blueprint

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `blueprint_id` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/tickets/{ticket_id}/revokeBlueprint`

**Revoke Blueprint at Entity Level**

To revoke blueprint from an entity

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `ticket_id` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

