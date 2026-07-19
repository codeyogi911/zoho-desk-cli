# DisplayEntity

Source: [`v1.0/DisplayEntity.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/DisplayEntity.json) @ `master`

### POST `/api/v1/agents/{agentId}/{entityName}/{entityId}/display`

**Auto Display an Entity**

This API is used to instruct an agent's browser to open and display a given entity automatically without any manual action required by the agent.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `agentId` | path | **yes** | Id of the agent in whose browser the entity to be opened. |
| `entityName` | path | **yes** | Name of the entity that needs to be opened.Values allowed are: tickets, contacts. |
| `entityId` | path | **yes** | Id of the entity. |
| _(1 cross-file ref not inlined)_ | | | |

