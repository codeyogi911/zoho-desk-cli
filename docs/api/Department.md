# Department

Source: [`v1.0/Department.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/Department.json) @ `master`

### POST `/api/v1/departments/{departmentId}/associateAgents`

**Associate agents to department**

This API associates agents to a department.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `departmentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `agentIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/departments/{departmentId}`

**Get department**

This API fetches the details of a department from your help desk

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `departmentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/departments/{departmentId}`

**Update department**

This API updates the details of an existing department.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `departmentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `isAssignToTeamEnabled` | boolean (nullable) | no | Key that denotes if the assign to team functionality is enabled or not |
| `nameInCustomerPortal` | string (nullable) | no | Display name of the department in the help center; maxLength 200 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/departments/{departmentId}/logo`

**Get department logo**

This API fetches the logo set for a department.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `fileSize` | query | no | Size of the image file to download. Values allowed are @THUMBNAIL@ (image with reduced dimensions and size) and @ACTUAL@ (image with actual  |
| `departmentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/departments/{departmentId}/logo`

**Upload department logo**

This API updates the logo set for a department.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `departmentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### DELETE `/api/v1/departments/{departmentId}/logo`

**Delete department logo**

This API removes the logo set for a department.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `departmentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/departments/{departmentId}/enable`

**Enable department**

This API enables a department in your help desk portal.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `departmentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/departments/{departmentId}/disable`

**Disable department**

This API disables a department in your help desk portal.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `departmentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `emailNewDepartment` | string\|integer (nullable) | no | — |
| `agentNewDepartment` | string\|integer (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/departmentsByIds`

**Get department details by department IDs**

This API fetches the details of the departments whose IDs are passed in the API request.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `departmentIds` | query | **yes** | Comma-separated array of department IDs. Maximum number of IDs allowed is 50. |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/departments/{departmentId}/agents`

**List agents in department**

This API lists the agents in a department.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `fieldName` | query | no | Name of the field that must be used for searching and listing agents. Values allowed are: @firstName@, @lastName@, @name@, and @emailId@. |
| `searchStr` | query | no | String to search for agents by first name, last name, or email ID. The string must contain at least one character. Three search methods are  |
| `isLightAgent` | query | no | Key that denotes if the agents must be light or non light. |
| `sortOrder` | query | no | To sort the available list of agents in either ascending or descending order. Values allowed are: @asc@ or @desc@ |
| `limit` | query | no | Number of agents to fetch; default value is 10 and maximum value is 200 |
| `from` | query | no | Index number, starting from which the agents must be listed |
| `isConfirmed` | query | no | Key that denotes if the agents must be confirmed or unconfirmed. |
| `status` | query | no | Key that filters agents, based on their activation status: @ACTIVE@ or @DISABLED@ |
| `departmentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/departments/count`

**Get department count**

This API returns the number of departments configured in your help desk portal.


### POST `/api/v1/departments/{departmentId}/dissociateAgents`

**Dissociate agents from department**

This API dissociates agents from a department.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `departmentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `agentIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/departments`

**List departments**

This API lists a particular number of departments, based on the limit specified.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `chatStatus` | query | no | Key that filters departments based on their chat status. Values allowed are @AVAILABLE@, @DISABLED@, @NOT_CREATED@, and @${UNAVAILABLE}@. @$ |
| `searchStr` | query | no | String to search for agents by first name, last name, or email ID. The string must contain at least one character. Three search methods are  |
| `isEnabled` | query | no | Key that filters departments based on their enabled status |
| `limit` | query | no | Number of agents to fetch; default value is 10 and maximum value is 200 |
| `from` | query | no | Index number, starting from which the agents must be listed |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/departments`

**Add department**

This API adds a department to your help desk portal.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `isAssignToTeamEnabled` | boolean (nullable) | no | Key that denotes if the assign to team functionality is enabled or not |
| `nameInCustomerPortal` | string (nullable) | no | Display name of the department in the help center; maxLength 200 |
| `isVisibleInCustomerPortal` | boolean (nullable) | no | Key that denotes if the department is visible in the help center or not |
| `name` | string (nullable) | no | Name of the department; maxLength 200 |
| `description` | string (nullable) | no | A short description of the department; maxLength 100 |
| `associatedAgentIds` | array (nullable) | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/departments/checkExists`

**Check for duplicate departments**

This API checks if multiple departments have the same name.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `departmentName` | query | **yes** | Name of the department for which you want to check duplicate entries |
| _(1 cross-file ref not inlined)_ | | | |

