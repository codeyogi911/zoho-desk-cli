# Followers

Source: [`v1.0/Followers.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/Followers.json) @ `master`

### GET `/api/v1/{moduleAPIName}/{entityId}/followersCount`

**Get Entity followers count**

This API fetches the count of follower list based on given filter

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `userType` | query | no | To get the followers count based on userType allowed values !@ AGENTS@!, !@ END_USERS@!, default value : all users will be processed |
| `moduleAPIName` | path | **yes** | — |
| `entityId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/{moduleAPIName}/{entityId}/followers`

**Get Entity followers details**

This API fetches the list of follower details based on the given filter

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `limit` | query | no | Number of followers to list |
| `from` | query | no | Index number, starting from which the followers must be listed. Default value is 1. |
| `userType` | query | no | To get the followers count based on userType allowed values !@ AGENTS@!, !@ END_USERS@!, default value : all users will be processed |
| `moduleAPIName` | path | **yes** | — |
| `entityId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/{moduleAPIName}/{entityId}/unfollow`

**UnFollow the entity**

This API unfollows the requested entity by the requested user

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `moduleAPIName` | path | **yes** | — |
| `entityId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/{moduleAPIName}/{entityId}/follow`

**Follow the Entity**

This API follows the requested entity by the requested user

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `moduleAPIName` | path | **yes** | — |
| `entityId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

