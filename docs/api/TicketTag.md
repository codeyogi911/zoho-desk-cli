# TicketTag

Source: [`v1.0/TicketTag.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/TicketTag.json) @ `master`

### GET `/api/v1/tickets/{ticketId}/tags`

**List tags in a ticket**

This API lists tags associated with a ticket.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/tickets/{ticketId}/dissociateTag`

**Dissociate Ticket Tags**

This API removes a single tag or multiple tags from a ticket.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `tags` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/recentTicketTags`

**List recent tags**

This API lists the five most recent tags associated with tickets.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `departmentId` | query | **yes** | ID of the department from which the tags must be fetched |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/recentTicketTags/{tagId}`

**Update recent tags**

This API adds a tag to the list of recently viewed tags. tag_id is a mandatory parameter in the API request.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `tagId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/tags/{currentTagId}/replace`

**Replace the specified tags**

This API replaces a tag to the specified tag. tag_id is a mandatory parameter in the API request.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `currentTagId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `id` | string\|integer (nullable) | **yes** | Tag ID of the Replacing Tag |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/ticketTags`

**List tickets tags**

This API lists the ticket tags added in your help desk portal.�

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `departmentId` | query | **yes** | ID of the department from which the tags must be fetched |
| `limit` | query | no | Number of tags to fetch |
| `from` | query | no | Index number, starting from which the tags must be fetched |
| `sortBy` | query | no | Key that sorts tags by a specific attribute: createdTime or count. The default sorting order is descending. |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/tickets/{ticketId}/associateTag`

**Associate Ticket Tags**

This API adds a single tag or multiple tags to a ticket.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `tags` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/tags/search`

**Search tags**

This API searches for tags added in your help desk portal.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `searchVal` | query | no | Search keyword related to the tag. |
| `departmentId` | query | **yes** | ID of the department from which the tags must be fetched |
| `limit` | query | no | Number of tags to fetch |
| `from` | query | no | Index number, starting from which the tags must be fetched |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/tags/{tagId}/tickets`

**List tickets by tag**

This API lists tickets containing the tag specified.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Additional information related to the tickets. Values allowed are: @contacts@, @products@, @departments@, @team@, @isRead@ and @assignee@. Y |
| `limit` | query | no | Number of tags to fetch |
| `from` | query | no | Index number, starting from which the tags must be fetched |
| `sortBy` | query | no | Key that sorts the tickets by a specific attribute: @dueDate@, @recentThread@, @createdTime@, or @ticketNumber@. The default sorting order i |
| `tagId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

