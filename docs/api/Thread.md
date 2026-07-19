# Thread

Source: [`v1.0/Thread.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/Thread.json) @ `master`

### PATCH `/api/v1/tickets/{ticketId}/draftReply/{threadId}`

**Update Draft**

This API updates a draft thread created via the @EMAIL@, @FACEBOOK@, or @FORUM@ channel.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `threadId` | path | **yes** | — |
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body** — one of:

<details><summary><code>emailThreadSendReply</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `ticketStatus` | string (nullable) | no | Status of the ticket. Includes the custom statuses configured in your help desk portal. |
| `attachmentIds` | array (nullable) | no | — |
| `to` | string (nullable) | no | To email ID in the thread, applicable only for @EMAIL@ channel; maxLength 13000 |
| `fromEmailAddress` | string (nullable) | no | Mandatory parameter for creating an email thread. Applicable for @EMAIL@, @ONLINE_CHAT@, @OFFLINE_CHAT@, @CUSTOMERPORTAL@, and @FORUMS@ channels.; maxLength 300 |
| `contentType` | string (nullable) | no | Formatting type of the content. Applicable only for the @EMAIL@ channel. Values supported are @html@ and @plainText@ (default).; maxLength 100; enum: html, plainText, text/html |
| `isForward` | boolean (nullable) | no | Key that returns if the thread was sent as a forward. Applicable only for the @EMAIL@ channel. |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>

<details><summary><code>facebookSendReply</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `respondedIn` | string (nullable) | no | Time taken by the agent to respond to the customer; maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>

<details><summary><code>forumSendReply</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `respondedIn` | string (nullable) | no | Time taken by the agent to respond to the customer; maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>


### GET `/api/v1/tickets/{requestId}/threads/{threadId}/originalContent`

**Get Original Mail Content**

This API get the orginal mail content including mail headers

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `threadId` | path | **yes** | — |
| `requestId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/tickets/{ticketId}/sendReply`

**Send Email Reply**

This API sends an email reply. The from address in the email must be a from address configured in your help desk portal.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `ticketId` | path | **yes** | — |
| `parentConversationId` | query | no | — |
| `impersonatedUserId` | header | no | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body** — one of:

<details><summary><code>emailThreadSendReply</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `ticketStatus` | string (nullable) | no | Status of the ticket. Includes the custom statuses configured in your help desk portal. |
| `attachmentIds` | array (nullable) | no | — |
| `to` | string (nullable) | no | To email ID in the thread, applicable only for @EMAIL@ channel; maxLength 13000 |
| `fromEmailAddress` | string (nullable) | no | Mandatory parameter for creating an email thread. Applicable for @EMAIL@, @ONLINE_CHAT@, @OFFLINE_CHAT@, @CUSTOMERPORTAL@, and @FORUMS@ channels.; maxLength 300 |
| `contentType` | string (nullable) | no | Formatting type of the content. Applicable only for the @EMAIL@ channel. Values supported are @html@ and @plainText@ (default).; maxLength 100; enum: html, plainText, text/html |
| `isForward` | boolean (nullable) | no | Key that returns if the thread was sent as a forward. Applicable only for the @EMAIL@ channel. |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>

<details><summary><code>facebookSendReply</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `respondedIn` | string (nullable) | no | Time taken by the agent to respond to the customer; maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>

<details><summary><code>twitterSendReply</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `respondedIn` | string (nullable) | no | Time taken by the agent to respond to the customer; maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>

<details><summary><code>forumSendReply</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `respondedIn` | string (nullable) | no | Time taken by the agent to respond to the customer; maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>


### POST `/api/v1/tickets/{ticketId}/draftReply`

**Draft Email Reply**

This API drafts an email reply. The from address in the email must be a from address configured in your help desk portal.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `ticketId` | path | **yes** | — |
| `parentConversationId` | query | no | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body** — one of:

<details><summary><code>emailThreadSendReply</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `ticketStatus` | string (nullable) | no | Status of the ticket. Includes the custom statuses configured in your help desk portal. |
| `attachmentIds` | array (nullable) | no | — |
| `to` | string (nullable) | no | To email ID in the thread, applicable only for @EMAIL@ channel; maxLength 13000 |
| `fromEmailAddress` | string (nullable) | no | Mandatory parameter for creating an email thread. Applicable for @EMAIL@, @ONLINE_CHAT@, @OFFLINE_CHAT@, @CUSTOMERPORTAL@, and @FORUMS@ channels.; maxLength 300 |
| `contentType` | string (nullable) | no | Formatting type of the content. Applicable only for the @EMAIL@ channel. Values supported are @html@ and @plainText@ (default).; maxLength 100; enum: html, plainText, text/html |
| `isForward` | boolean (nullable) | no | Key that returns if the thread was sent as a forward. Applicable only for the @EMAIL@ channel. |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>

<details><summary><code>facebookSendReply</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `respondedIn` | string (nullable) | no | Time taken by the agent to respond to the customer; maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>

<details><summary><code>forumSendReply</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `respondedIn` | string (nullable) | no | Time taken by the agent to respond to the customer; maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>


### GET `/api/v1/tickets/{ticketId}/threads`

**List all threads **

This API lists all threads in your helpdesk.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `limit` | query | no | Number of threads to fetch |
| `from` | query | no | Index number, starting from which the threads must be fetched |
| `sortBy` | query | no | Key that sorts the threads by sendDateTime.<br>If the value of sortBy key is: <br> <ul><li> "<b>sendDateTime</b>" - sorting will be done in  |
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### DELETE `/api/v1/tickets/{ticketId}/threads/{threadId}/attachments/{attachmentId}`

**Delete attachment**

This API deletes an attachment from a draft thread.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `threadId` | path | **yes** | — |
| `attachmentId` | path | **yes** | ID of the attachment to be deleted |
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

