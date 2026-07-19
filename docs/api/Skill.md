# Skill

Source: [`v1.0/Skill.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/Skill.json) @ `master`

### GET `/api/v1/skills`

**List all skills**

This API lists all skills in a department

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `searchString` | query | no | Search string, Used to filter skills by name starting with this string |
| `skillTypeId` | query | no | Skill Type Id, to Filter Skills by SkillType |
| `skillIds` | query | no | The IDs of the skills to list separated by commas. You can pass upto 50 IDs. |
| `departmentId` | query | **yes** | Department Id |
| `limit` | query | no | Number of skill to list, @allowed minimum value 1, maximum value 100,default is 100@ |
| `from` | query | no | Index number, starting from which the skills must be listed |
| `status` | query | no | Active inactive filter for Skills. Values allowed are @ACTIVE@ and @INACTIVE@ |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/skills`

**Create skill**

This API Creates a skill

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `skillTypeId` | string\|integer (nullable) | **yes** | — |
| `agentIds` | array (nullable) | no | — |
| `criteria` | object (nullable) | **yes** | — |
| `name` | string (nullable) | **yes** | maxLength 50 |
| `description` | string (nullable) | no | maxLength 100 |
| `status` | string (nullable) | **yes** | maxLength 100; enum: ACTIVE, INACTIVE |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/skills/order`

**Reorder Skills in a Department**

This API lists reorders Skills in a Department

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `skillIds` | array (nullable) | **yes** | — |
| `departmentId` | string\|integer (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/tickets/{ticketId}/executeSkillbasedAssignment`

**Execute Skill Based Assignment**

This API assigns tickets to agents according to their designated skills and routing preferences.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/skills/{skillId}`

**Get details of a skill**

This API Gets the details of a skill

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `skillId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### DELETE `/api/v1/skills/{skillId}`

**Delete skill**

This API deletes a skill from your help desk portal

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `skillId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/skills/{skillId}`

**Update skill**

This API Updates a skill

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `skillId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `skillTypeId` | string\|integer (nullable) | no | — |
| `agentIds` | array (nullable) | no | — |
| `name` | string (nullable) | no | maxLength 50 |
| `description` | string (nullable) | no | maxLength 100 |
| `status` | string (nullable) | no | maxLength 100; enum: ACTIVE, INACTIVE |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/skills/criteriaFields`

**Get Criteria Fields for Skill in a Department**

This API returns list of fields supported in criteria for Skills by module

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `departmentId` | query | **yes** | Department Id |
| `module` | query | **yes** | Module, Allowed values are @tickets@,@contacts@ and @accounts@ |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/agents/{agentId}/mapSkills`

**Map Skills in a Department with an Agent**

This API modifies skills mapped for an agent in a department

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `agentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `skillIds` | array (nullable) | **yes** | — |
| `departmentId` | string\|integer (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/tickets/{ticketId}/recalculateSkills`

**Recalculate Skills for a ticket**

This API removes existing skills and reapplies the required ones based on the ticket's current circumstances.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/skills/{skillId}/relatedRules`

**List associated automation rules of the skill**

This API lists a particular number of automation rules that include a skill,based on the limit specified

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `limit` | query | no | Number of skill to list, @allowed minimum value 1, maximum value 100,default is 100@ |
| `from` | query | no | Index number, starting from which the skills must be listed |
| `skillId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/agents/{agentId}/skills`

**Get Skills of an Agent**

Returns skills mapped with an agent by department 

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `departmentIds` | query | **yes** | list of Department Ids separated by commas,Maximum @10@ department ids allowed |
| `agentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

