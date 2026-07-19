# blueprintTransitions

Source: [`v1.0/blueprintTransitions.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/blueprintTransitions.json) @ `master`

### GET `/api/v1/tickets/{ticket_id}/transitions/{transition_id}/attachments/{attachment_id}/content`

**View a specific attachment added to a transition draft**

Get attachment of a transition draft

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `attachment_id` | path | **yes** | — |
| `ticket_id` | path | **yes** | — |
| `transition_id` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### DELETE `/api/v1/tickets/{ticket_id}/transitions/{transition_id}/attachments/{attachment_id}`

**Delete attachment of a transition draft**

Delete a specific attachment added to a transition draft.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `attachment_id` | path | **yes** | — |
| `ticket_id` | path | **yes** | — |
| `transition_id` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

