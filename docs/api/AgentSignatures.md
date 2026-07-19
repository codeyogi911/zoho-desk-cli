# AgentSignatures

Source: [`v1.0/AgentSignatures.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/AgentSignatures.json) @ `master`

### GET `/api/v1/agents/{agentId}/signatures`

**Get signatures of agent**

This API fetches the different signatures configured by an agent.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `agentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/agents/{agentId}/signatures`

**Update signatures of agent**

This API updates the existing signatures of an agent.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `agentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `customizedSignatures` | $ref | no | — |
| `defaultSignature` | string (nullable) | no | maxLength 65000 |
| `isActive` | boolean (nullable) | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/agents/{agentId}/updateCustomizedSignature`

**Update customized signatures of agent**

This API updates the customized signatures of an agent.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `agentId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `signature` | string (nullable) | **yes** | maxLength 100 |
| `departmentId` | string\|integer (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

