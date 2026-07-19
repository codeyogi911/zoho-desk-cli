# Team

Source: [`v1.0/Team.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/Team.json) @ `master`

### GET `/api/v1/departments/{departmentId}/teams`

**List teams in department**

This API fetches details of all the teams in a particular department.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `departmentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/teams`

**List teams from all associated departments**

This API fetches details of all teams created in all departments to which the current user belongs.


### POST `/api/v1/teams`

**Create team**

This API creates a team in your help desk portal.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `roles` | array (nullable) | no | — |
| `departmentId` | string\|integer (nullable) | **yes** | — |
| `name` | string (nullable) | **yes** | maxLength 50 |
| `description` | string (nullable) | no | maxLength 255 |
| `subTeams` | array (nullable) | no | — |
| `agents` | array (nullable) | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/teams/{team_id}/deleteTeam`

**Delete team**

This API deletes an existing team from your help desk portal. To reassign the open and on hold tickets and tasks of the deleted team to a different team, pass the <b>ticketNewTeam</b>, <b>taskNewTeam</b>, <b>ticketNewAgent</b>, and <b>taskNewAgent</b> team parameters in the API request. If you do not want to assign the tickets to another team, pass the values of <b>ticketNewTeam</b> and <b>ticketNewAgent</b> as null. However, in the case of tasks, either <b>taskNewTeam</b> or <b>taskNewAgent</b> must have a valid value. Both parameters cannot be passed as null.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `team_id` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `ticketNewAgent` | string\|integer (nullable) | **yes** | — |
| `ticketNewTeam` | string\|integer (nullable) | **yes** | — |
| `taskNewTeam` | string\|integer (nullable) | **yes** | — |
| `taskNewAgent` | string\|integer (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/teams/{teamId}/associables`

**List associable teams**

This API lists the other teams that can be added as sub-teams to the current team.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `teamId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/roles/{role_id}/teams`

**List associated teams for a role**

This API fetches details of all the teams associated with a particular role.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `role_id` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/agents/{agentId}/teams`

**List associated teams of agent**

This API fetches details of all the teams to which an agent belongs.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `agentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/teams/{team_id}/members`

**List details of team members**

This API fetches details of all the members of a particular team.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Secondary information related to the team. Values allowed are @profile@, @role@. You can include all two values by separating them with comm |
| `team_id` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/teams/{teamId}`

**Get team**

This API fetches the details of a team.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `teamId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/teams/{team_id}`

**Update team**

This API updates details of an existing team.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `team_id` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `roles` | array (nullable) | no | — |
| `name` | string (nullable) | no | maxLength 50 |
| `description` | string (nullable) | no | maxLength 255 |
| `subTeams` | array (nullable) | no | — |
| `agents` | array (nullable) | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

