# EmailTemplates

Source: [`v1.0/EmailTemplates.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/EmailTemplates.json) @ `master`

### GET `/api/v1/templates`

**Listing Templates**

List all Templates

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `searchStr` | query | no | String to search for templates by name. The string must contain at least one character. Three search methods are supported: 1) string* - Sea |
| `departmentId` | query | **yes** | the corresponding department to be fetched |
| `module` | query | **yes** | The name of the module |
| `limit` | query | no | number of templates to be retrieved Range 1-50, @DEFAULT 50@ |
| `from` | query | no | from index, @DEFAULT 1@ |
| `folderId` | query | no | the corresponding folder to be fetched |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/templates`

**Add Template **

Add a new Template 

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `templateName` | string (nullable) | **yes** | maxLength 250 |
| `subject` | string (nullable) | **yes** | maxLength 1000 |
| `recordType` | string (nullable) | **yes** | maxLength 100; enum: tickets, tasks, contacts, accounts, products, calls, events |
| `departmentId` | string\|integer (nullable) | **yes** | — |
| `replyTo` | string (nullable) | no | maxLength 100 |
| `attachmentIds` | $ref | no | — |
| `body` | string (nullable) | no | maxLength 64000 |
| `fromId` | string (nullable) | **yes** | maxLength 100 |
| `contentType` | string (nullable) | **yes** | maxLength 100; enum: plaintext, richtext |
| `folderId` | string\|integer (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/templates/{emailTemplateId}/cloneAttachments`

**Cloning a Email Template Attachments**

Cloning an exisiting Template's attachments 

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `emailTemplateId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/templates/placeHolders`

**Fetching placeholders **

List the placeholders supported in emailTemplates

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `departmentId` | query | **yes** | the corresponding department to be fetched |
| `module` | query | **yes** | The name of the module |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/templates/{emailTemplateId}`

**View Template**

View a particular Template

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `emailTemplateId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PUT `/api/v1/templates/{emailTemplateId}`

**Update Template **

Update an existing Template 

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `emailTemplateId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `templateName` | string (nullable) | no | maxLength 250 |
| `subject` | string (nullable) | no | maxLength 1000 |
| `recordType` | string (nullable) | no | maxLength 100; enum: tickets, tasks, contacts, accounts, products, calls, events |
| `departmentId` | string\|integer (nullable) | no | — |
| `replyTo` | string (nullable) | no | maxLength 100 |
| `attachmentIds` | $ref | no | — |
| `body` | string (nullable) | no | maxLength 64000 |
| `fromId` | string (nullable) | no | maxLength 100 |
| `contentType` | string (nullable) | no | maxLength 100; enum: plaintext, richtext |
| `folderId` | string\|integer (nullable) | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### DELETE `/api/v1/templates/{emailTemplateId}`

**Delete Template **

Delete a Template 

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `emailTemplateId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/templates/{emailTemplateId}/render`

**Rendering a Template **

Render an exisiting Template into reply 

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `entityId` | query | **yes** | — |
| `emailTemplateId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `source` | string (nullable) | no | maxLength 100; enum: TICKET_REPLY, SLA, AUTOMATION_ALERTS, NOTIFICATIONS |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

