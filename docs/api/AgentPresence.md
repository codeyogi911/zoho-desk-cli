# AgentPresence

Source: [`v1.0/AgentPresence.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/AgentPresence.json) @ `master`

### GET `/api/v1/agentAvailabilityConfig`

**Get Agent Availability Configuration**

This API fetches the agent availability setting configured in your help desk portal. 


### POST `/api/v1/agentAvailabilityConfig`

**Update Agent Availability Configuration**

This API updates the agent availability setting configured in your help desk portal.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `agentIdleTime` | string\|integer (nullable) | no | — |
| `treatIdleAgentsAsOffline` | boolean (nullable) | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/offlineAgents`

**Get Offline Agents**

This API lists the agents who are currently offline in a particular department.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Key that includes additional, channel-specific information. Values allowed are: mailStatus, phoneStatus, phoneMode, chatStatus, and presence |
| `departmentId` | query | **yes** | ID of the department from which the availability details should be fetched. To include all accessible departments, pass the value of this ke |
| `limit` | query | no | Number of agents to list. The default value is 20 and the maximum value allowed is 6000. |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/agentAvailability`

**Get Current Availability**

This API lists the current availability of agents in a particular department.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Key that includes additional, channel-specific information. Values allowed are: mailStatus, phoneStatus, phoneMode, chatStatus, and presence |
| `departmentId` | query | **yes** | ID of the department from which the availability details should be fetched. To include all accessible departments, pass the value of this ke |
| `limit` | query | no | Number of agents to list. The default value is 20 and the maximum value allowed is 6000. |
| `from` | query | no | Index number, starting from which the agents must be fetched. The default value is 0 and the maximum value allowed is 5999. |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/onlineAgents`

**Get Online Agents**

This API lists the agents who are currently online in a particular department.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Key that includes additional, channel-specific information. Values allowed are: mailStatus, phoneStatus, phoneMode, chatStatus, and presence |
| `departmentId` | query | **yes** | ID of the department from which the availability details should be fetched. To include all accessible departments, pass the value of this ke |
| `limit` | query | no | Number of agents to list. The default value is 20 and the maximum value allowed is 6000. |
| _(1 cross-file ref not inlined)_ | | | |

