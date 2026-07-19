# Account

Source: [`v1.0/Account.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/Account.json) @ `master`

### POST `/api/v1/accounts/{accountId}/associateProducts`

**Associate products with an account**

This API associates products with an account. Only a maximum of 10 products can be associated with an account through a single API request.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `accountId` | path | **yes** | Unique ID of the account |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `departmentId` | string\|integer (nullable) | no | — |
| `ids` | array (nullable) | **yes** | — |
| `associate` | boolean (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/accounts/{accountId}/merge`

**Merge Accounts**

This API merges two or more accounts.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `accountId` | path | **yes** | Unique ID of the account |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `ids` | array (nullable) | **yes** | — |
| `source` | $ref | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/contacts/{contactId}/accounts`

**List accounts of contact**

This API lists the accounts associated with a particular contact.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `limit` | query | no | Number of accounts to fetch |
| `from` | query | no | Index number, starting from which the accounts must be fetched |
| `sortBy` | query | no | Sort by a specific attribute: @accountName@ or @createdTime@ or @mappingType@ . The default sorting order is ascending. A @-@ prefix denotes |
| `startsWith` | query | no | Letter with which the names of the accounts must start |
| `contactId` | path | **yes** | Unique ID of the contact |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/accounts/{accountId}/statistics`

**Get account statistics**

This API fetches the overall statistics of an account.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `departmentId` | query | no | Unique ID of the department |
| `accountId` | path | **yes** | Unique ID of the account |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/accounts/{accountId}/tickets`

**List tickets by account**

This API lists tickets received from a specific account.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Additional information related to the tickets. Values allowed are: contacts, products, departments, team, isRead and assignee. You can pass  |
| `departmentId` | query | no | Unique ID of the department |
| `dueDate` | query | no | Filter by ticket duedate. Values allowed are @overdue@, @tomorrow@, @currentWeek@, @currentMonth@ and @today@. You can include both values b |
| `limit` | query | no | Number of accounts to fetch |
| `from` | query | no | Index number, starting from which the accounts must be fetched |
| `sortBy` | query | no | Sort by a specific attribute: @createdTime@ or @modifiedTime@. The default sorting order is ascending. A @-@ prefix denotes descending order |
| `isSpam` | query | no | Filters Spam tickets |
| `accountId` | path | **yes** | Unique ID of the account |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/accounts`

**List accounts**

This API lists a particular number of accounts, based on the limit specified. 

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `limit` | query | no | Number of accounts to fetch |
| `from` | query | no | Index number, starting from which the accounts must be fetched |
| `sortBy` | query | no | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/accounts`

**Create Account**

This API creates an account in your help desk portal.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `country` | string (nullable) | no | Country in which the account is based; maxLength 30 |
| `code` | string (nullable) | no | Zip code; maxLength 30 |
| `cf` | object (nullable) | no | — |
| `city` | string (nullable) | no | City in which the account is based; maxLength 30 |
| `customFields` | object (nullable) | no | — |
| `street` | string (nullable) | no | Address of the account; maxLength 250 |
| `annualrevenue` | string (nullable) | no | Annual revenue of the account; maxLength 100 |
| `description` | string (nullable) | no | A short description of the account; maxLength 65535 |
| `industry` | string (nullable) | no | Industry in which the account operates; maxLength 120 |
| `state` | string (nullable) | no | State in which the account is based; maxLength 30 |
| `ownerId` | string\|integer (nullable) | no | ID of account owner |
| `fax` | string (nullable) | no | Fax number of the account; maxLength 30 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/accounts/{accountId}/contracts`

**Get contract**

Getting contracts of an Account

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `contractStatus` | query | no | Contract Status,Indicates the Current Status of the Contract, Values are @ACTIVE@, @EXPIRED@, @FUTURE@ |
| `departmentId` | query | no | Unique ID of the department |
| `limit` | query | no | Number of contracts to fetch, Ranges from 1-50, DEFAULT 50 |
| `from` | query | no | Index number, starting from which the accounts must be fetched |
| `accountId` | path | **yes** | Unique ID of the account |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/accounts/{accountId}`

**Get Account**

This API fetches an account from your help desk portal.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Allowed values are : @owner@ |
| `accountId` | path | **yes** | Unique ID of the account |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/accounts/{accountId}`

**Update Account**

This API updates details of an existing account.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `accountId` | path | **yes** | Unique ID of the account |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `country` | string (nullable) | no | Country in which the account is based; maxLength 30 |
| `code` | string (nullable) | no | Zip code; maxLength 30 |
| `cf` | object (nullable) | no | — |
| `city` | string (nullable) | no | City in which the account is based; maxLength 30 |
| `customFields` | object (nullable) | no | — |
| `street` | string (nullable) | no | Address of the account; maxLength 250 |
| `annualrevenue` | string (nullable) | no | Annual revenue of the account; maxLength 100 |
| `description` | string (nullable) | no | A short description of the account; maxLength 65535 |
| `industry` | string (nullable) | no | Industry in which the account operates; maxLength 120 |
| `state` | string (nullable) | no | State in which the account is based; maxLength 30 |
| `ownerId` | string\|integer (nullable) | no | ID of account owner |
| `fax` | string (nullable) | no | Fax number of the account; maxLength 30 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/accounts/{accountId}/history`

**Get account history**

This API fetches the ticket history of an account.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `agentId` | query | no | Key that filters ticket activities performed by a particular agent |
| `contactId` | path | **yes** | Unique ID of the contact |
| `departmentId` | query | no | Unique ID of the department |
| `limit` | query | no | Number of accounts to fetch |
| `from` | query | no | Index number, starting from which the accounts must be fetched |
| `accountId` | path | **yes** | Unique ID of the account |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/accounts/moveToTrash`

**Delete Accounts**

This API moves the accounts specified to the Recycle Bin.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `accountIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/products/{productId}/accounts`

**List accounts associated with product**

This API lists the accounts associated with a product

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `limit` | query | no | Number of accounts to fetch |
| `from` | query | no | Index number, starting from which the accounts must be fetched |
| `sortBy` | query | no | Key that sorts the accounts by a specific attribute: @accountName@ or @createdTime@.The default sorting order is ascending. A @-@ prefix den |
| `productId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/accounts/updateMany`

**Update many accounts**

This API updates multiple accounts at once.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `isCustomField` | boolean (nullable) | no | — |
| `fieldName` | string (nullable) | **yes** | — |
| `ids` | $ref | **yes** | — |
| `fieldValue` | string (nullable) | no | maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

