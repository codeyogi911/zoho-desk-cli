# Ticket

Source: [`v1.0/Ticket.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/Ticket.json) @ `master`

### GET `/api/v1/tickets/{ticketId}/resolution`

**Get ticket resolution**

This API fetches details related to the resolution of a ticket.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### DELETE `/api/v1/tickets/{ticketId}/resolution`

**Delete ticket resolution**

This API deletes a resolution added to a ticket.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/tickets/{ticketId}/resolution`

**Update ticket resolution**

This API updates the resolution field of a ticket.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `isNotifyContact` | boolean (nullable) | no | Key that specifies if the contact associated must be notified about the resolution |
| `content` | string (nullable) | **yes** | Content to add in the field; maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/agentsTicketsCount`

**List all agentsTicketsCount**

This API returns the number of tickets assigned to multiple agents.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `agentIds` | query | **yes** | Comma-separated array of agent IDs. Maximum number of IDs allowed is 50. |
| `departmentId` | query | **yes** | ID of the department from which the ticket count must be fetched |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/tickets/moveToTrash`

**Move Tickets to trash**

This API moves tickets to the Recycle Bin

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `ticketIds` | $ref | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/associatedTickets`

**List all associated tickets**

This API lists a particular number of tickets that are associated to you from your help desk, based on the limit specified.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Key that returns additional information related to a ticket. Values allowed are: contacts, products, and assignee. All three values can be p |
| `follower` | query | no | Filter by followers of the ticket. Values allowed : a valid @agentId@. |
| `departmentId` | query | **yes** | ID of the department from which the ticket count must be fetched |
| `limit` | query | no | Number of tickets to fetch |
| `sharedDepartmentId` | query | no | Fetches only the tickets shared from @departmentId@ to @sharedDepartmentId@. If @departmentId@ is not provided, fetches all the tickets shar |
| `from` | query | no | Index number, starting from which the tickets must be listed |
| `assignee` | query | no | assignee - Key that filters tickets by assignee. Values allowed are @Unassigned@ or a valid @assigneeId@. Multiple @assigneeIds@ can be pass |
| `receivedInDays` | query | no | Fetches recent tickets, based on @customer response time@. Values allowed are @15@, @30@ , @90@. |
| `isShared` | query | no | Filter all shared tickets actually belonging to @departmentId@ if @isShared@ is true. If @departmentId@ is not provided and if @isShared@ is |
| `status` | query | no | Filter by resolution status of the ticket. You can include multiple values by separating them with a comma |
| `commenter` | query | no | Filter by commenters of the ticket. Values allowed : a valid @agentId@. As of now, either @follower@ or @commenter@ is supported. If both pa |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/tickets/updateMany`

**Bulk update tickets**

This API updates multiple tickets at once.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `isCustomField` | boolean (nullable) | no | — |
| `fieldName` | string (nullable) | **yes** | — |
| `ids` | $ref | **yes** | — |
| `fieldValue` | object (nullable) | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/tickets/deleteSpam`

**Delete spam tickets**

This API deletes the given spam tickets

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `ticketIds` | $ref | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/tickets/archivedTickets`

**Get Archived Ticket List**

This API gets the archived tickets list in given department.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Key that returns additional information related to a ticket. Values allowed are: @contacts@, @products@,@departments@,@team@,@isRead@ and @a |
| `departmentId` | query | **yes** | ID of the department from which the ticket count must be fetched |
| `limit` | query | no | Number of tickets to fetch |
| `viewType` | query | no | View Type - Supported Values 1 for Compact view , 2 for Classic view ,4 for Table View. If view type is not specified, Classic View will be  |
| `from` | query | no | Index number, starting from which the tickets must be listed |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/tickets/{ticketId}/move`

**Move ticket**

This API helps move a ticket from one department to another. @Note:@ The departmentId query parameter will be deprecated soon. Therefore, going forward, the departmentId attribute must be passed in the body of the API request.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `departmentId` | string\|integer (nullable) | **yes** | ID of the department in which the ticket exists |
| `forumId` | string\|integer (nullable) | no | ID of the community sub-category to which the forum ticket (forum topic converted into a ticket) must be moved |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/tickets/{ticketId}/metrics`

**Get ticket metrics**

This API fetches details related to the response and resolution times of a ticket.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/tickets/{ticketId}/merge`

**Merge two tickets**

This API merges two different tickets.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `ids` | $ref | **yes** | — |
| `source` | $ref | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/tickets/emptySpam`

**Empty spam tickets**

This API deletes all spam tickets.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `departmentId` | string\|integer (nullable) | **yes** | ID of the department to which the tickets belong |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/tickets/{ticketId}/notifyArticleUsage`

**Map articles to tickets**

This API maps tickets with help articles to automatically suggest the same articles for similar tickets that arrive later.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/tickets/{ticketId}/resolutionHistory`

**Get resolution history**

This API fetches the resolution history of a ticket

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/tickets/markSpam`

**Mark ticket as spam**

This API marks tickets as spam.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `ids` | $ref | **yes** | — |
| `isSpam` | boolean (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/contacts/{contactId}/tickets`

**List tickets by contact**

This API lists tickets received from a specific contact.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Additional information related to the tickets. Values allowed are: @products@, @departments@, @team@, @isRead@ and @assignee@. You can pass  |
| `departmentId` | query | **yes** | ID of the department from which the ticket count must be fetched |
| `dueDate` | query | no | Filter by ticket duedate. Values allowed are @overdue@, @tomorrow@, @currentWeek@, @currentMonth@ and @today@. You can include both values b |
| `limit` | query | no | Number of tickets to fetch |
| `from` | query | no | Index number, starting from which the tickets must be listed |
| `sortBy` | query | no | Sort by a specific attribute: @createdTime@ or @modifiedTime@. The default sorting order is ascending. A @-@ prefix denotes descending order |
| `isSpam` | query | no | Filters Spam tickets |
| `contactId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/tickets/{ticketId}/markAsRead`

**Mark as read**

This API marks a ticket as read by the user.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/tickets`

**List all tickets**

This API lists a particular number of tickets, based on the limit specified.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | — |
| `departmentId` | query | **yes** | ID of the department from which the ticket count must be fetched |
| `dueDate` | query | no | Filter by ticket duedate. Values allowed are @overdue@, @tomorrow@, @currentWeek@, @currentMonth@ and @today@. You can include both values b |
| `limit` | query | no | Number of tickets to fetch |
| `channel` | query | no | — |
| `from` | query | no | Index number, starting from which the tickets must be listed |
| `sortBy` | query | no | — |
| `assignee` | query | no | assignee - Key that filters tickets by assignee. Values allowed are @Unassigned@ or a valid @assigneeId@. Multiple @assigneeIds@ can be pass |
| `teamIds` | query | no | — |
| `receivedInDays` | query | no | Fetches recent tickets, based on @customer response time@. Values allowed are @15@, @30@ , @90@. |
| `closedTime` | query | no | — |
| `status` | query | no | Filter by resolution status of the ticket. You can include multiple values by separating them with a comma |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/tickets`

**Create a ticket**

This API creates a ticket in your helpdesk.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `contactId` | string\|integer (nullable) | no | ID of the contact who raised the ticket. If a value is not available for this key, make sure to include the _contact_ JSON object. If neither attribute is avail |
| `departmentId` | string\|integer (nullable) | no | ID of the department to which the ticket belongs |
| `contact` | object (nullable) | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/closeTickets`

**Closed many tickets**

This API closes multiple tickets at once.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `ids` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/ticketQueueView/count`

**List all ticketQueueView count**

This API returns the number of tickets in a particular view.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `agentId` | query | no | ID of the agent assigned to resolve the ticket |
| `viewId` | query | **yes** | ID of the view whose ticket count must be fetched |
| `departmentId` | query | **yes** | ID of the department from which the ticket count must be fetched |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/tickets/{ticketId}`

**Get a ticket**

This API fetches a single ticket from your helpdesk.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Key that fetches secondary information related to the ticket. Values allowed are: @contacts@, @products@, @assignee@, @departments@, @contra |
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/tickets/{ticketId}`

**Update a ticket**

This API updates the details of an existing ticket.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `contactId` | string\|integer (nullable) | no | ID of the contact who raised the ticket. If a value is not available for this key, make sure to include the _contact_ JSON object. If neither attribute is avail |
| `resolution` | string (nullable) | no | Resolution notes recorded in the ticket; maxLength 65535 |
| `sharedDepartments` | array (nullable) | no | — |
| `uploads` | array (nullable) | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/tickets/{ticketId}/markAsUnRead`

**Mark as unread**

This API marks a ticket as unread by the user.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/tickets/{ticketId}/threads/{threadId}/split`

**Split tickets**

This API splits an incoming ticket thread into a new ticket.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `threadId` | path | **yes** | — |
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/products/{productId}/tickets`

**List tickets by products**

This API lists tickets received from a specific products.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Additional information related to the tickets. Values allowed are: @products@, @departments@, @team@, @isRead@ and @assignee@. You can pass  |
| `departmentId` | query | **yes** | ID of the department from which the ticket count must be fetched |
| `dueDate` | query | no | Filter by ticket duedate. Values allowed are @overdue@, @tomorrow@, @currentWeek@, @currentMonth@ and @today@. You can include both values b |
| `limit` | query | no | Number of tickets to fetch |
| `from` | query | no | Index number, starting from which the tickets must be listed |
| `sortBy` | query | no | Sort by a specific attribute: @createdTime@ or @modifiedTime@. The default sorting order is ascending. A @-@ prefix denotes descending order |
| `isSpam` | query | no | Filters Spam tickets |
| `productId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

