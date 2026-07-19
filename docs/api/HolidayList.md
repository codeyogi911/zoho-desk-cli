# HolidayList

Source: [`v1.0/HolidayList.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/HolidayList.json) @ `master`

### GET `/api/v1/holidayList`

**List holiday lists**

This API lists a particular number of holiday lists, based on the limit specified

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `limit` | query | no | Number of holiday lists to list |
| `from` | query | no | Index number, starting from which the holiday lists must be listed |
| `status` | query | no | Activation status of the holiday list. Values allowed are @ACTIVE@ and @INACTIVE@ |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/holidayList`

**Create holiday list**

This API creates a holiday list in your help desk portal

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `associatedBusinessHourIds` | array (nullable) | no | — |
| `holidays` | $ref | **yes** | — |
| `name` | string (nullable) | **yes** | maxLength 100 |
| `status` | string (nullable) | **yes** | maxLength 100; enum: ACTIVE, INACTIVE |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/holidayList/{holidayListId}`

**Get holiday list**

This API fetches the details of a holiday list configured in your help desk portal

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `holidayListId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/holidayList/{holidayListId}`

**Update holiday list**

This API updates the details of a holiday list configured in your help desk portal

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `holidayListId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `associatedBusinessHourIds` | array (nullable) | no | — |
| `holidays` | $ref | no | — |
| `name` | string (nullable) | no | maxLength 100 |
| `status` | string (nullable) | no | maxLength 100; enum: ACTIVE, INACTIVE |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

