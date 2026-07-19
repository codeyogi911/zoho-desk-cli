# RuleGroup

Source: [`v1.0/RuleGroup.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/RuleGroup.json) @ `master`

### GET `/api/v1/rulegroups`

**Get All RuleGroups**

This API returns a list of all rule groups configured for a specific engine.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `from` | query | no | The index number from which the rule groups should be listed. This is used for pagination. For example, if you want to skip the first 10 rul |
| `limit` | query | no | Specifies the maximum number of rule groups to return in the response. The value must be between 1 and 50. |
| `departmentId` | query | no | Specifies the ID to filter rule groups by department. Only rule groups belonging to this department will be listed. |
| `module` | query | **yes** | Represents the API name of the module for which you want to filter rule groups. |
| `engineSysName` | query | **yes** | The system name of the engine (e.g., WORKFLOWS, MACRO) to filter rule groups associated with a particular automation engine. |
| `status` | query | no | Specifies the status of the rule group. Based on this parameter, you can filter rule groups. Only rule groups with the specified status ("AC |
| `rulegroupIds` | query | no | The IDs of the rulegroups to list separated by commas. You can pass up to 50 IDs. |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/rulegroups`

**Create RuleGroup**

This API creates a new RuleGroup.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `name` | string | **yes** | — |
| `description` | string | no | — |
| `engine` | object | **yes** | — |
| `departmentProperties` | array | **yes** | — |
| `module` | object | no | — |
| `events` | array | no | — |
| `rules` | array | **yes** | — |


### PUT `/api/v1/rulegroups/{id}`

**Update RuleGroup**

This API updates the rulegroup

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `id` | path | **yes** | RuleGroup ID to be updated |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `id` | string | **yes** | — |
| `name` | string | no | — |
| `description` | string | no | — |
| `engine` | object | **yes** | — |
| `departmentProperties` | array | **yes** | — |
| `module` | object | **yes** | — |
| `events` | array | **yes** | — |
| `rules` | array | **yes** | — |

