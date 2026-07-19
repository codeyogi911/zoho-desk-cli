# ContactDeduplication

Source: [`v1.0/ContactDeduplication.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/ContactDeduplication.json) @ `master`

### GET `/api/v1/groupContactDuplicateValues`

**List duplicate contacts**

This API lists the duplicate entries of a contact.The _fieldName_ parameters is mandatory in the API request <br/></br/>_Note:_<br/> If you encounter a 202 status code while executing this API request, it means there are 100,000 or more contacts in the help desk portal. Matching the records and finding duplicates will be time-consuming in such a scenario. Therefore, the deduplication request will be accepted, and after the process is completed, an automated report will be sent to the user who initiated the deduplication.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `fieldName` | query | **yes** | Name of the field whose values must be matched for deduplication.Values allowed are: !@firstName,@! !@lastName,@! !@email,@! !@secondaryEmai |
| `swFieldValue` | query | no | Key that specifies the letter with which the field values must start |
| `limit` | query | no | Number of contacts to fetch |
| `from` | query | no | Index number starting from which the contacts must be fetched |
| `sortBy` | query | no | Key that sorts the contacts by a specific attribute: @count@ or @fieldValue@. The default sorting order is ascending. A @-@ prefix denotes d |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/contactsDeduplication/defaultFieldName`

**Get name of default field**

This API fetches the name of the field set as the default field for contact deduplication.


### POST `/api/v1/contactsDeduplication/defaultFieldName`

**Set default field for contact deduplication**

This API sets the field you specify as the default field for deduplicating contacts.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `fieldName` | string (nullable) | **yes** | maxLength 100; enum: firstName, lastName, email, secondaryEmail, phone, fullName, bothEmail |
| `markDefault` | boolean (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/groupContacts`

**List details of duplicate contacts**

This API lists all the details of duplicate contacts.The _fieldName_ and _fieldValues_ parameters are mandatory in the API request

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Secondary information related to the contact. Value allowed is: @accounts@ |
| `fieldName` | query | **yes** | Name of the field whose values must be matched for deduplication.Values allowed are: !@firstName,@! !@lastName,@! !@email,@! !@secondaryEmai |
| `limit` | query | no | Number of contacts to fetch |
| `sortBy` | query | no | Key that sorts the contacts by a specific attribute: !@firstName,@! !@lastName,@! !@fullName,@! !@phone,@! !@email,@! !@account,@! !@created |
| `from` | query | no | Index number starting from which the contacts must be fetched |
| `fieldValues` | query | **yes** | Actual values in each field related to the contact |
| _(1 cross-file ref not inlined)_ | | | |

