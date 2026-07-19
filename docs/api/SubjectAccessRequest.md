# SubjectAccessRequest

Source: [`v1.0/SubjectAccessRequest.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/SubjectAccessRequest.json) @ `master`

### POST `/api/v1/subjectAccessRequests/exportAll`

**Export all subject data from Zoho Desk**

This API exports data related to the subject, from your Zoho Desk portal.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `fieldConditions` | array (nullable) | no | — |
| `contactEmailId` | string (nullable) | **yes** | maxLength 255 |
| `callBackUrl` | string (nullable) | no | maxLength 2000 |
| `module` | string (nullable) | **yes** | maxLength 100; enum: allEntities, contacts, tickets |
| `referenceTicketNumber` | string\|integer (nullable) | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/subjectAccessRequests/fieldsAndConditions`

**Get fields and conditions**

This API fetchs possible fileds list and conditions

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `module` | query | **yes** | Name of the modules from which the resources must be fetched. Values allowed are @tickets@ and @contacts@. If you want to fetch resources fr |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/subjectAccessRequests/{sarId}`

**Get subject access request**

This API fetches the details of a particular SAR.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Additional information related to the request. Values allowed are: @createdBy@ and @modifiedBy@. You can pass multiple values by separating  |
| `sarId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/subjectAccessRequests/eraseAll`

**Erase all subject data from Zoho Desk**

This API erases data related to the subject, from your Zoho Desk portal.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `fieldConditions` | array (nullable) | no | — |
| `contactEmailId` | string (nullable) | **yes** | maxLength 255 |
| `module` | string (nullable) | **yes** | maxLength 100; enum: allEntities, contacts, tickets |
| `referenceTicketNumber` | string\|integer (nullable) | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/subjectAccessRequests`

**List subject access requests**

This API lists a particular number of subject access requests, based on the limit specified.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `duration` | query | no | Period in which the requests were made. Values allowed are: @TODAY@, @LAST_24_HOURS@, @LAST_7_DAYS@, @LAST_30_DAYS@, @CURRENT_WEEK@, and @CU |
| `include` | query | no | Additional information related to the requests. Values allowed are: @createdBy@ and @modifiedBy@. You can pass multiple values by separating |
| `contactEmailId` | query | no | Email ID of the contact who made the request. |
| `limit` | query | no | Number of requests to list. The default value is @10@ and the maximum value supported is @100@. |
| `from` | query | no | Index number, starting from which the requests must be fetched. |
| `status` | query | no | Processing status of the request. Values allowed are: @INITIATED@, @INPROGRESS@, @COMPLETED@, @CANCELED@, @EXPORTED@, @PARTIALLY_COMPLETED@, |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/subjectAccessRequests/export`

**Export specific resources**

This API exports specific resources related to a subject access request.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `contactEmailId` | string (nullable) | **yes** | maxLength 255 |
| `referenceTicketNumber` | string\|integer (nullable) | no | — |
| `ids` | $ref | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/subjectAccessRequests/count`

**Get count of resources related to request**

This API returns the number of resources related to a subject access request.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `fieldConditions` | array (nullable) | no | — |
| `contactEmailId` | string (nullable) | **yes** | maxLength 255 |
| `module` | string (nullable) | **yes** | maxLength 100; enum: allEntities, contacts, tickets |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/subjectAccessRequests/erase`

**Erase specific resources**

This API erases specific resources related to a subject access request.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `contactEmailId` | string (nullable) | **yes** | maxLength 255 |
| `referenceTicketNumber` | string\|integer (nullable) | no | — |
| `ids` | $ref | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

