# TicketTemplate

Source: [`v1.0/TicketTemplate.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/TicketTemplate.json) @ `master`

### POST `/api/v1/ticketTemplates/deleteMany`

**Delete ticket template**

This API deletes a ticket template from your help desk portal.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `ids` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/ticketTemplates/{ticketTemplateId}`

**Get ticket template**

This API fetches the details of a particular ticket template.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `ticketTemplateId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/ticketTemplates/{ticketTemplateId}`

**Update ticket template**

This API helps update the details of a particular ticket template.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `ticketTemplateId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `showInCustomerPortal` | boolean (nullable) | no | Key that specifies if the template must be displayed in the help center or not |
| `ticketTemplateName` | string (nullable) | no | Name of the ticket template; maxLength 200 |
| `ticketTemplateValues` | $ref | no | — |
| `layoutId` | string\|integer (nullable) | no | ID of the ticket layout from which the template is derived |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/ticketTemplates`

**List ticket templates**

This API lists a particular number of ticket templates, based on the limit specified.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `showInCustomerPortal` | query | no | Visibility of the templates in the help center |
| `departmentId` | query | no | ID of the department from which templates must be fetched |
| `limit` | query | no | Number of templates to list. The default value is 10 and the maximum value supported is 100 |
| `from` | query | no | Index number, starting from which the templates must be fetched |
| `layoutId` | query | no | ID of the layout from which templated must be fetched for the given department ID |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/ticketTemplates`

**Create ticket template**

This API helps create a ticket template in your help desk portal.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `showInCustomerPortal` | boolean (nullable) | no | Key that specifies if the template must be displayed in the help center or not |
| `ticketTemplateName` | string (nullable) | **yes** | Name of the ticket template; maxLength 200 |
| `ticketTemplateValues` | $ref | **yes** | — |
| `layoutId` | string\|integer (nullable) | **yes** | ID of the ticket layout from which the template is derived |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

