# EntityBlueprints

Source: [`v1.0/EntityBlueprints.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/EntityBlueprints.json) @ `master`

### POST `/api/v1/tickets/{ticketId}/transitions/{transitionId}/discardDraft`

**Delete the during actions transition draft**

To delete the during actions transition draft

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `transitionId` | path | **yes** | — |
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/tickets/{ticketId}/transitions/{transitionId}/saveDraft`

**Save the during actions transition draft**

To save the during actions transition draft

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `transitionId` | path | **yes** | — |
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `ATTACHMENT` | $ref | no | — |
| `RESOLUTION` | $ref | no | — |
| `FIELD_UPDATE` | $ref | no | — |
| `APPROVAL` | $ref | no | — |
| `REPLY` | $ref | no | — |
| `COMMENT` | $ref | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

