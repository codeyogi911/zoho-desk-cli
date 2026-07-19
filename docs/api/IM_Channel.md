# IM_Channel

Source: [`v1.0/IM_Channel.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/IM_Channel.json) @ `master`

### GET `/api/v1/im/channels/{id}`

**Get a Channel**

This API fetches details of an channel.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Additional information related to the channel. Allowed values are @preference@, @creator@ |
| `id` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/im/channels`

**List Channels**

This API lists all channels

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Additional information related to the channels.If passed in the param, then these values will be appended in the channel response. Allowed v |
| `departmentId` | query | no | Department Id for which channels to be fetched |
| `integrationServiceId` | query | **yes** | Channel ID to filter |
| _(1 cross-file ref not inlined)_ | | | |

