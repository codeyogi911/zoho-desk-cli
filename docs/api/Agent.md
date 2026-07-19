# Agent

Source: [`v1.0/Agent.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/Agent.json) @ `master`

### GET `/api/v1/myPreferences`

**Get My Preferences**

This API fetches the preferences of the currently logged in agent.


### PATCH `/api/v1/myPreferences`

**Update My Preferences**

This API updates the preferences of the currently logged in agent.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `namePattern` | array (nullable) | no | — |
| `currentDepartment` | string\|integer (nullable) | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/uploadMyPhoto`

**Upload my photo**

This API sets the profile photo for the currently logged in agent.<p><b>Note</b>: To upload your photo generate OAuthToken for the scope: Desk.settings.UPDATE,profile.userphoto.UPDATE or Desk.basic.UPDATE,profile.userphoto.UPDATE </p>


### POST `/api/v1/agents/{agentId}/reassignment`

**Schedule reassignment for deactivated or deleted agents**

This API schedules reassignment of tickets, tasks, and automations belonging to a deleted/deactivated agent to another agent within the same department.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `agentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `agentReassignment` | $ref | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/agentsByIds`

**Get agent details by agentId**

This API fetches details of agents via the agent IDs passed in the API request.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `agentIds` | query | **yes** | Comma-separated array of agent IDs. Maximum number of IDs allowed is 50. |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/agents/{agentId}/photo`

**Get agent photo**

This API gets the profile photo for the given agent id.<p><b>Note</b>: To get agent photo generate OAuthToken for the scope: Desk.settings.READ,profile.userphoto.READ or Desk.basic.READ,profile.userphoto.READ </p>

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `fileSize` | query | no | Size of the image file to download. Values allowed are @THUMBNAIL@ (image with reduced dimensions and size) and @ACTUAL@ (image with actual  |
| `agentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/agents/activate`

**Activate agents**

This API activates agents in your help desk.


### POST `/api/v1/deletedAgents/{agentId}/anonymize`

**Anonymize deleted agent**

This API removes the identification details of a deleted agent.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `agentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `anonymizedName` | string (nullable) | no | maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/agents`

**List agents**

This API lists a particular number of agents, based on the limit specified.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Secondary information related to agents, The allowed values are profile, role. You can include all two values by separating them with commas |
| `roleIds` | query | no | Comma-separated array of role IDs. Maximum number of IDs allowed is 50. |
| `searchStr` | query | no | String to search for agents by first name, last name, or email ID. The string must contain at least one character. The supported search meth |
| `limit` | query | no | Number of agents to fetch; default value is 10 and maximum value is 200 |
| `rolePermissionType` | query | no | Types of roles and permissions of the agents to list. The allowed values are @AgentPublic@, @AgentPersonal@,@AgentTeamPersonal@, @Admin@, @L |
| `profileIds` | query | no | Comma-separated array of profile IDs. Maximum number of IDs allowed is 50. |
| `from` | query | no | Index number, starting from which the deleted agents must be fetched |
| `isConfirmed` | query | no | Filters Confirmed & Unconfirmed agents |
| `departmentIds` | query | no | Comma-separated array of department IDs. Maximum number of IDs allowed is 50. |
| `status` | query | no | Parameter that filters agents based on their activation status: @ACTIVE@ or @DISABLED@ |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/agents`

**Add agent**

This API adds an agent to your help desk.<p><br>Keep in mind the following points while adding an agent: <ol> <li>The<b>emailId</b>,<b>lastName</b>,<b>associatedDepartmentIds</b>, and <b>rolePermissionType</b> are mandatory in the API request.</li> <li>To assign the profile and role for the agents, pass any of the following values with the <b>rolePermissionType</b> key: <ol type="a"><li>For the Support Administrator profile and CEO role, pass <b>"rolePermissionType"</b>:<b>"Admin"</b></li> <li>For the Agent profile and public role, pass <b>"rolePermissionType"</b>:<b>"AgentPublic"</b><li>For the Agent profile and personal role, pass <b>"rolePermissionType"</b>:<b>"AgentPersonal"</b></li> </li><li>For custom profiles and roles, pass <b>"rolePermissionType"</b>:<b>"Custom"</b> and <b>"roleId"</b>:<b>"&lt;actual role ID&gt;"</b>, <b>"profileId"</b>:<b>"&lt;actual profile ID&gt;"</b> </li><li>For the light agent profile and role, pass <b>"rolePermissionType"</b>:<b>"Light"</b></li><li>For the Agent profile and Personal Team role, pass <b>"rolePermissionType"</b>:<b>"AgentTeamPersonal"</b></li></ol> </li></ol></p>

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `lastName` | string (nullable) | **yes** | maxLength 50 |
| `extn` | string (nullable) | no | maxLength 100 |
| `roleId` | string\|integer (nullable) | **yes** | — |
| `langCode` | string (nullable) | no | maxLength 100 |
| `mobile` | string (nullable) | no | maxLength 100 |
| `emailId` | string (nullable) | **yes** | maxLength 100 |
| `associatedChatDepartmentIds` | array (nullable) | no | — |
| `associatedDepartmentIds` | array (nullable) | **yes** | — |
| `firstName` | string (nullable) | no | maxLength 50 |
| `phone` | string (nullable) | no | maxLength 100 |
| `countryCode` | string (nullable) | no | maxLength 100 |
| `profileId` | string\|integer (nullable) | **yes** | — |
| `rolePermissionType` | string (nullable) | **yes** | maxLength 100; enum: AgentPublic, AgentPersonal, AgentTeamPersonal, Admin, Custom, Light |
| `aboutInfo` | string (nullable) | no | maxLength 65535 |
| `status` | string (nullable) | no | maxLength 100; enum: ACTIVE, DISABLED |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/myinfo`

**Get My Information**

This API fetches details of the currently logged in agent. 

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Secondary information related to the agent. Values allowed are profile, role, associatedDepartments, and associatedChatDepartments. You can  |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/agents/{agentId}`

**Get agent**

This API fetches details of an agent in your help desk.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Secondary information related to the agent. Values allowed are profile, role, associatedDepartments, associatedChatDepartments and verifiedE |
| `agentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/agents/{agentId}`

**Update agent**

This API updates details of an agent.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `agentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `lastName` | string (nullable) | no | maxLength 50 |
| `extn` | string (nullable) | no | maxLength 100 |
| `roleId` | string\|integer (nullable) | no | — |
| `langCode` | string (nullable) | no | maxLength 100 |
| `mobile` | string (nullable) | no | maxLength 100 |
| `emailId` | string (nullable) | no | maxLength 100 |
| `associatedChatDepartmentIds` | array (nullable) | no | — |
| `associatedDepartmentIds` | array (nullable) | no | — |
| `firstName` | string (nullable) | no | maxLength 50 |
| `phone` | string (nullable) | no | maxLength 100 |
| `countryCode` | string (nullable) | no | maxLength 100 |
| `profileId` | string\|integer (nullable) | no | — |
| `rolePermissionType` | string (nullable) | no | maxLength 100; enum: AgentPublic, AgentPersonal, AgentTeamPersonal, Admin, Custom, Light |
| `aboutInfo` | string (nullable) | no | maxLength 65535 |
| `status` | string (nullable) | no | maxLength 100; enum: ACTIVE, DISABLED |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/agents/{agentId}/deactivate`

**Deactivate agent**

This API deactivates an agent in your help desk.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `agentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/deleteMyPhoto`

**Delete My Photo**

This API deletes the profile photo of the currently logged in agent.


### POST `/api/v1/agents/deleteUnconfirmed`

**Delete unconfirmed agents**

This API deletes unconfirmed agents from your help desk.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `agentIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/agents/count`

**Get agents count**

This API lists the agents count by status, confirmed and include light

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `isConfirmed` | query | no | Filters Confirmed & Unconfirmed agents |
| `includeLightAgent` | query | no | Count light agent. |
| `status` | query | no | Parameter that filters agents based on their activation status: @ACTIVE@ or @DISABLED@ |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/agents/reinvite`

**Reinvite unconfirmed agents**

This API sends reinvitation mails to unconfirmed agents.

