# Organization

Source: [`v1.0/Organization.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/Organization.json) @ `master`

### GET `/api/v1/organizations/{organizationId}`

**Get Organization**

This API fetches the details of an organization from your help desk.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `organizationId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/organizations/{organizationId}`

**Update Organization**

This API updates the details of an organization.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `organizationId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `zip` | string (nullable) | no | maxLength 100 |
| `country` | string (nullable) | no | maxLength 50 |
| `website` | string (nullable) | no | maxLength 50 |
| `city` | string (nullable) | no | maxLength 50 |
| `companyName` | string (nullable) | no | maxLength 50 |
| `mobile` | string (nullable) | no | maxLength 30 |
| `description` | string (nullable) | no | maxLength 250 |
| `employeeCount` | string\|integer (nullable) | no | — |
| `referrerUrl` | string (nullable) | no | maxLength 1000 |
| `referrerFrom` | string (nullable) | no | maxLength 100; enum: OtherZohoServices, Google |
| `ref_value` | string (nullable) | no | maxLength 1000 |
| `phoneNumber` | string (nullable) | no | maxLength 100 |
| `portalName` | string (nullable) | no | maxLength 100 |
| `street` | string (nullable) | no | maxLength 50 |
| `primaryContact` | string (nullable) | no | maxLength 100 |
| `currencyLocale` | string (nullable) | no | maxLength 100 |
| `alias` | string (nullable) | no | maxLength 50 |
| `state` | string (nullable) | no | maxLength 50 |
| `fax` | string (nullable) | no | maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/organizations/{organizationId}/favicon`

**Get Organization Favicon**

This API fetches the favicon set for an organization/portal in your help desk.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `fileSize` | query | no | Size of the image file to download. Values allowed are @THUMBNAIL@ (image with reduced dimensions and size) and @ACTUAL@ (image with actual  |
| `organizationId` | path | **yes** | — |


### POST `/api/v1/organizations/{organizationId}/favicon`

**Update Organization Favicon**

This API updates the favicon set for an organization/portal in your help desk.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `organizationId` | path | **yes** | — |


### DELETE `/api/v1/organizations/{organizationId}/favicon`

**Delete Organization Favicon**

This API updates the favicon set for an organization/portal in your help desk.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `organizationId` | path | **yes** | — |


### POST `/api/v1/organizations/markDefault`

**Update Default Organizaion**

This API updates the default organization for the current user in Zoho Desk.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `id` | string\|integer (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/organizations/{organizationId}/logo`

**Get Organization Logo**

This API fetches the logo set for an organization/portal in your help desk.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `fileSize` | query | no | Size of the image file to download. Values allowed are @THUMBNAIL@ (image with reduced dimensions and size) and @ACTUAL@ (image with actual  |
| `organizationId` | path | **yes** | — |


### POST `/api/v1/organizations/{organizationId}/logo`

**Update Organization Logo**

This API updates the logo set for an organization/portal in your help desk.<p><b>Note</b>: To upload organization logo generate OAuthToken for the scope: Desk.settings.UPDATE,profile.orglogo.UPDATE or Desk.basic.UPDATE,profile.orglogo.UPDATE </p>

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `organizationId` | path | **yes** | — |


### DELETE `/api/v1/organizations/{organizationId}/logo`

**Delete Organization Logo**

This API deletes the logo set for an organization/portal in your help desk.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `organizationId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/organizations`

**Get Organizations**

This API lists all organizations to which the current user belongs.


### GET `/api/v1/accessibleOrganizations`

**Get Accessible Organizations**

This API lists all organizations which can be accessed using the current Oauth token.

