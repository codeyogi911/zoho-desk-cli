# SupportPlan

Source: [`v1.0/SupportPlan.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/SupportPlan.json) @ `master`

### GET `/api/v1/supportPlans/{supportPlanId}`

**Get Support Plan Details**

To get details of a specific support plan

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `supportPlanId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### DELETE `/api/v1/supportPlans/{supportPlanId}`

**Delete Support Plan**

This API deletes a support plan.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `supportPlanId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/supportPlans/{supportPlanId}`

**Update Support Plan**

This API Updates the Support Plan

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `supportPlanId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `supportType` | string (nullable) | no | maxLength 100; enum: UNLIMITED_SUPPORT, HOURS, TICKETS, PRICE |
| `slaId` | string\|integer (nullable) | no | — |
| `creditDetails` | $ref | no | — |
| `name` | string (nullable) | no | maxLength 100 |
| `status` | string (nullable) | no | maxLength 100; enum: ACTIVE, DISCONTINUED |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/supportPlans`

**List all Support Plans**

This API lists all support plans in a department

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `departmentId` | query | **yes** | Department Id |
| `status` | query | no | Active,Discontinued filter for support plans. Values allowed are @ACTIVE@ and @DISCONTINUED@ |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/supportPlans`

**Create Support Plan**

This API Creates a Support Plan

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `supportType` | string (nullable) | **yes** | maxLength 100; enum: UNLIMITED_SUPPORT, HOURS, TICKETS, PRICE |
| `slaId` | string\|integer (nullable) | **yes** | — |
| `creditDetails` | $ref | **yes** | — |
| `departmentId` | string\|integer (nullable) | **yes** | — |
| `name` | string (nullable) | **yes** | maxLength 100 |
| `status` | string (nullable) | **yes** | maxLength 100; enum: ACTIVE, DISCONTINUED |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

