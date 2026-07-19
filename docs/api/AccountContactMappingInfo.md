# AccountContactMappingInfo

Source: [`v1.0/AccountContactMappingInfo.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/AccountContactMappingInfo.json) @ `master`

### PATCH `/api/v1/accountContactMapping/{mappingId}`

**Update association info**

This API updates the details of an account-contact mapping.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `mappingId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `mappingType` | string (nullable) | no | maxLength 100; enum: PRIMARY |
| `isAccountTicketsViewable` | boolean (nullable) | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

