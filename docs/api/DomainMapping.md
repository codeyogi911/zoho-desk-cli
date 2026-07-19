# DomainMapping

Source: [`v1.0/DomainMapping.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/DomainMapping.json) @ `master`

### GET `/api/v1/domains/{domain}`

**Get domain**

This API fetches the details of a domain from your help desk.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `domain` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### DELETE `/api/v1/domains/{domain}`

**Delete unused domain**

This API deletes unused domain from your help desk.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `domain` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/domains/apply`

**Apply domain**

This API maps a domain to the default portal in your help desk.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `domain` | string (nullable) | **yes** | maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/domains`

**List domains**

This API lists the domains configured in your help desk.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `isVerified` | query | no | Key that filters domains based on their verification status |
| `isApplied` | query | no | Key that filters domains based on their application status in the help desk |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/domains`

**Add domain**

This API adds a domain to your help desk.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `domain` | string (nullable) | **yes** | maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/domains/verify`

**Verify domain**

This API verifies a domain in your help desk.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `method` | string (nullable) | no | maxLength 100; enum: CNAME, HTML |
| `domain` | string (nullable) | **yes** | maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/domains/reset`

**Reset current domain**

This API resets the current domain of the default portal in your help desk.

