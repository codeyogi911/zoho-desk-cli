# Webhook

Source: [`v1.0/Webhook.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/Webhook.json) @ `master`

### GET `/api/v1/webhooks`

**Get Webhooks**

This API lists all webhooks configured in your help desk.


### POST `/api/v1/webhooks`

**Create webhook**

This API creates a webhook in your help desk. When the API is invoked, a validation GET request is sent to the subscription URL. That subscription end-point must return a 200 OK message to confirm the subscription. If the 200 OK message is not received, a validation POST request is initiated to the subscription URL. Failure to receive a 200 OK message will result in the failure of webhook creation.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `subscriptions` | $ref | **yes** | — |
| `includeEventsFrom` | array (nullable) | no | — |
| `isEnabled` | boolean (nullable) | no | — |
| `name` | string (nullable) | no | maxLength 100 |
| `description` | string (nullable) | no | maxLength 3000 |
| `ignoreSourceId` | string (nullable) | no | maxLength 100 |
| `url` | string (nullable) | **yes** | maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/webhooks/{webhookId}`

**Get webhook**

This API fetches a single webhook from your help desk.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `webhookId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### DELETE `/api/v1/webhooks/{webhookId}`

**Delete Webhook**

This API deletes an existing webhook. After this API is executed, the URL in the webhook stops receiving event information.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `webhookId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/webhooks/{webhookId}`

**Update Webhook**

This API updates the details of an existing webhook. When the webhook's URL is altered, a validation GET request is sent to the new URL. If the 200 OK message is not received, a validation POST request is initiated.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `webhookId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `subscriptions` | $ref | **yes** | — |
| `includeEventsFrom` | array (nullable) | no | — |
| `isEnabled` | boolean (nullable) | no | — |
| `name` | string (nullable) | no | maxLength 100 |
| `description` | string (nullable) | no | maxLength 3000 |
| `ignoreSourceId` | string (nullable) | no | maxLength 100 |
| `url` | string (nullable) | no | maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

