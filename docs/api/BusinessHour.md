# BusinessHour

Source: [`v1.0/BusinessHour.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/BusinessHour.json) @ `master`

### GET `/api/v1/businessHours/{businessHourId}`

**Get business hours set**

This API fetches the details of a business hours set configured in your help desk portal

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `businessHourId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/businessHours/{businessHourId}`

**Update business hours set**

This API updates the details of a business hours set configured in your help desk portal

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `businessHourId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `timeZoneId` | string (nullable) | no | maxLength 100 |
| `name` | string (nullable) | no | maxLength 100 |
| `holidayListId` | string\|integer (nullable) | no | — |
| `businessTimes` | $ref | no | — |
| `type` | string (nullable) | no | maxLength 100; enum: 24X7, SPECIFIC, CUSTOM |
| `status` | string (nullable) | no | maxLength 100; enum: ACTIVE, INACTIVE |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/businessHours`

**List business hour sets**

This API lists a particular number of business hour sets, based on the limit specified

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `limit` | query | no | Number of business hour sets to list |
| `from` | query | no | Index number, starting from which the business hour sets must be listed |
| `businessHourIds` | query | no | The IDs of the BusinessHours to list separated by commas. You can pass upto 50 IDs. |
| `status` | query | no | Activation status of the business hour sets. Values allowed are @ACTIVE@ and @INACTIVE@ |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/businessHours`

**Create business hours set**

This API creates a business hours set in your help desk portal

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `timeZoneId` | string (nullable) | **yes** | maxLength 100 |
| `name` | string (nullable) | **yes** | maxLength 100 |
| `holidayListId` | string\|integer (nullable) | no | — |
| `businessTimes` | $ref | **yes** | — |
| `type` | string (nullable) | **yes** | maxLength 100; enum: 24X7, SPECIFIC, CUSTOM |
| `status` | string (nullable) | **yes** | maxLength 100; enum: ACTIVE, INACTIVE |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/businessHours/{businessHourId}/relatedRules`

**List associated automation rules for the business hour**

This API lists a particular number of automation rules that include a business hours set,based on the limit specified

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `limit` | query | no | Number of business hour sets to list |
| `from` | query | no | Index number, starting from which the business hour sets must be listed |
| `businessHourId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

