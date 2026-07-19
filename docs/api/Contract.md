# Contract

Source: [`v1.0/Contract.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/Contract.json) @ `master`

### POST `/api/v1/contracts/updateMany`

**Update many contracts**

This API updates multiple contracts at once.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `isCustomField` | boolean (nullable) | **yes** | Key that denotes if the field is a user-defined field or not |
| `fieldName` | string (nullable) | **yes** |  Name of the field to update; maxLength 100 |
| `ids` | array (nullable) | **yes** | — |
| `fieldValue` | string (nullable) | no | Value in the field; maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/contracts`

**List all contracts**

To get a list of contracts

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `accountId` | query | no | — |
| `include` | query | no | — |
| `ownerIds` | query | no | — |
| `limit` | query | no | — |
| `from` | query | no | — |
| `sortBy` | query | no | — |
| `contractName` | query | no | — |
| `departmentIds` | query | no | — |
| `fields` | query | no | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/contracts`

**Create a contract**

This API creates a contract in your helpdesk.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `associatedSLAId` | string\|integer (nullable) | **yes** | ID of the SLA associated with the contract |
| `cf` | object (nullable) | no | — |
| `productId` | string\|integer (nullable) | no | ID of the product associated with the contract |
| `endDate` | string (nullable) | no | Date until which the contract is valid; maxLength 100 |
| `customFields` | object (nullable) | no | — |
| `departmentId` | string\|integer (nullable) | **yes** | ID of the department to which the contract belongs |
| `notifyBefore` | string\|integer (nullable) | no | Number of days before endDate when notifications about contract expiry must be sent to the agents concerned  |
| `contractNumber` | string (nullable) | no | Serial number of the contract; maxLength 50 |
| `description` | string (nullable) | no | A short description of the contract; maxLength 65535 |
| `associatedSupportPlanId` | string\|integer (nullable) | **yes** | ID of the Associated Support Plan |
| `ownerId` | string\|integer (nullable) | **yes** | ID of the contract owner |
| `notificationAgentIds` | array (nullable) | no | — |
| `accountId` | string\|integer (nullable) | **yes** | ID of the account associated with the contract |
| `contractName` | string (nullable) | **yes** | Name of the contract; maxLength 80 |
| `startDate` | string (nullable) | **yes** | Date from which the contract is valid; maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/contracts/{id}`

**Get a contract**

This API fetches a single contract from your helpdesk.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `id` | path | **yes** | ID of the contract |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/contracts/{id}`

**Update a contract**

This API updates details of an existing contact.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `id` | path | **yes** | ID of the contract |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `associatedSLAId` | string\|integer (nullable) | no | ID of the SLA associated with the contract |
| `cf` | object (nullable) | no | — |
| `productId` | string\|integer (nullable) | no | ID of the product associated with the contract |
| `endDate` | string (nullable) | no | Date until which the contract is valid; maxLength 100 |
| `customFields` | object (nullable) | no | — |
| `departmentId` | string\|integer (nullable) | no | ID of the department to which the contract belongs |
| `notifyBefore` | string\|integer (nullable) | no | Number of days before endDate when notifications about contract expiry must be sent to the agents concerned  |
| `contractNumber` | string (nullable) | no | Serial number of the contract; maxLength 50 |
| `description` | string (nullable) | no | A short description of the contract; maxLength 65535 |
| `associatedSupportPlanId` | string\|integer (nullable) | no | ID of the Associated Support Plan |
| `ownerId` | string\|integer (nullable) | no | ID of the contract owner |
| `notificationAgentIds` | array (nullable) | no | — |
| `accountId` | string\|integer (nullable) | no | ID of the account associated with the contract |
| `contractName` | string (nullable) | no | Name of the contract; maxLength 80 |
| `startDate` | string (nullable) | no | Date from which the contract is valid; maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/contracts/count`

**Get contract count by custom view and department**

This API return the count of contract based on the custom view and department specified. If ownerId is specified, it will return the count of contracts owned by the owner in the specified department.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `viewId` | query | **yes** | — |
| `departmentId` | query | **yes** | — |
| `ownerId` | query | no | — |
| _(1 cross-file ref not inlined)_ | | | |

