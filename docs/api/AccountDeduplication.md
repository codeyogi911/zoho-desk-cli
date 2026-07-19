# AccountDeduplication

Source: [`v1.0/AccountDeduplication.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/AccountDeduplication.json) @ `master`

### GET `/api/v1/accountsDeduplication/defaultFieldName`

**Get Default Field Name**

This API fetches the name of the field set as the default field for account deduplication.


### POST `/api/v1/accountsDeduplication/defaultFieldName`

**Set default field for account deduplication**

This API sets the field you specify as the default field for deduplicating accounts.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `fieldName` | string (nullable) | **yes** | maxLength 100; enum: email, phone, accountName |
| `markDefault` | boolean (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/groupAccountDuplicateValues`

**List duplicate accounts**

This API lists the duplicate entries of an account.The _fieldName_ parameters is mandatory in the API request <br/></br/>_Note:_<br/> If you encounter a 202 status code while executing this API request, it means there are 100,000 or more accounts in the help desk portal. Matching the records and finding duplicates will be time-consuming in such a scenario. Therefore, the deduplication request will be accepted, and after the process is completed, an automated report will be sent to the user who initiated the deduplication.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `fieldName` | query | no | Name of the field whose values must be matched for deduplication.Values allowed are: !@email,@! !@phone,@! and !@accountName@! |
| `swFieldValue` | query | no | Key that specifies the letter with which the field values must start |
| `limit` | query | no | Number of accounts to fetch |
| `from` | query | no | Index number starting from which the accounts must be fetched |
| `sortBy` | query | no | Key that sorts the accounts by a specific attribute: @count@ or @fieldValue@. The default sorting order is ascending. A @-@ prefix denotes d |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/groupAccounts`

**List details of duplicate accounts**

This API lists all the details of duplicate accounts.The _fieldName_ and _fieldValues_ parameters are mandatory in the API request

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `fieldName` | query | **yes** | Name of the field whose values must be matched for deduplication.Values allowed are: !@email,@! !@phone,@! and !@accountName@! |
| `limit` | query | no | Number of accounts to fetch |
| `sortBy` | query | no | Key that sorts the accounts by a specific attribute: @accountName@ or @createdTime@ or @modifiedTime@. The default sorting order is ascendin |
| `from` | query | no | Index number starting from which the accounts must be fetched |
| `fieldValues` | query | **yes** | Actual values in each field related to the account |
| _(1 cross-file ref not inlined)_ | | | |

