# Channel

Source: [`v1.0/Channel.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/Channel.json) @ `master`

### GET `/api/v1/channels/{channelCode}/photo`

**Get Channel logo**

This API gets the logo for the given channel.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `height` | query | no | — |
| `channelCode` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/channels/{channelCode}`

**Get a Channel**

This API gets fetches details of a given channel.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `channelCode` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/channels`

**List configured channels**

This API fetches currently installed channels including System, Channel integration and Instant Messaging channels

