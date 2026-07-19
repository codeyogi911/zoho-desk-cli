# CommunityCategory

Source: [`v1.0/CommunityCategory.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/CommunityCategory.json) @ `master`

### POST `/api/v1/communityCategory/{categoryId}/disable`

**Disable community category or forum**

This API disables a community category or forum and restricts posting access to users.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `categoryId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/communityCategory/{categoryId}/enable`

**Enable community category or forum**

This API enables a community category or forum and provides posting access to users.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `categoryId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/communityCategory`

**List community categories**

This API lists a particular number of community categories.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `departmentId` | query | no | ID of the department for which the categories to be filtered. |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/communityCategory/{categoryId}/follow`

**Follow a community category or forum**

This API helps users to follow a community category or forum. 

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `categoryId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/communityCategory/{categoryId}/unfollow`

**Unfollow a community category or forum**

This API helps end-users unfollow a community category or forum.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `categoryId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/communityCategory/{categoryId}/followers`

**List followers of community category or forum**

This API lists a particular number of users who follow a community category or forum, based on the limit defined.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `limit` | query | no | Number of users to list |
| `from` | query | no | Index number, starting from which the users must be listed |
| `userType` | query | no | to filter agent and end user |
| `categoryId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/communityCategoryByPermalink`

**Get category or forum by permalink**

This API fetches the details of a community category or forum, based on the permalink in the API request. 

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `permalink` | query | **yes** | Permalink of the category or forum to fetch |
| `include` | query | no | Additional information related to the category or forum. Values allowed are: @postCount@, @followersCount@, and @commentCount@. |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/communityCategory/{categoryId}`

**Get community categories**

This API get a community categories details.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `categoryId` | path | **yes** | — |
| `include` | query | no | Additional information related to the category or forum. Values allowed are: @postCount@, @followersCount@, and @commentCount@. |
| _(1 cross-file ref not inlined)_ | | | |

