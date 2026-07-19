# IM_Message

Source: [`v1.0/IM_Message.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/IM_Message.json) @ `master`

### POST `/api/v1/im/channels/{channelId}/initiateSession`

**Initiate Session**

This API initiates a session with a template message

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `channelId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `receiverId` | string (nullable) | **yes** | ID to which Message Has to be sent; maxLength 100 |
| `receiverType` | string (nullable) | **yes** | Specifies receiverID type. Allowed value @PHONENUMBER@; maxLength 100; enum: PHONENUMBER |
| `meta` | $ref | no | — |
| `cannedMessageId` | string\|integer (nullable) | **yes** | TemplateMessageId to send that template |
| `language` | string (nullable) | **yes** | Language of Translation. Enter this input in ISO language code. For example @en@, @fr@, @de@, @bn@, @ta@ etc; maxLength 100 |
| `message` | string (nullable) | **yes** | Content of the message; maxLength 65535 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/channels/{channel_id}/photo`

**Update Channel logo**

This API updates the logo for the given channel. Logo of SYSTEM channels cannot be updated.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `channel_id` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

