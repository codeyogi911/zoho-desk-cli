# CommunityAttachment

Source: [`v1.0/CommunityAttachment.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/CommunityAttachment.json) @ `master`

### POST `/api/v1/communityAttachments`

**Add community attachment**

This API uploads files to the storage space allocated for the community module.


### GET `/api/v1/communityAttachments/{id}/content`

**Get unassociated attachment**

Unassociated attachments are those attachments uploaded to a community topic or comment that is not yet published or saved as a draft. This API fetches an unassociated attachment from the user community.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `id` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

