# AccountSla

Source: [`v1.0/AccountSla.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/AccountSla.json) @ `master`

### POST `/api/v1/accounts/{accountId}/sla/{slaId}`

**Associate or dissociate SLA from account**

This API associates or dissociates an SLA from an account.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `accountId` | path | **yes** | — |
| `slaId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `associate` | boolean (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/accounts/{accountId}/sla`

**List account SLAs**

This API lists a particular number of SLAs associated with an account, based on the limit defined.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `departmentId` | query | no | ID of the department from which the SLAs must be fetched. If you do not pass this parameter in the API request, SLAs from all permitted depa |
| `limit` | query | no | Number of SLAs to list |
| `from` | query | no | Index number, starting from which the SLAs must be fetched |
| `status` | query | no | Activation status of the SLAs. Values allowed are: @ACTIVE@ and @INACTIVE@ |
| `accountId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

