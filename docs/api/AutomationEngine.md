# AutomationEngine

Source: [`v1.0/AutomationEngine.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/AutomationEngine.json) @ `master`

### GET `/api/v1/automationEngine/engineSupportedActions`

**Get Supported Actions of an Engine**

This API fetches the supported Actions of an AutomationEngine

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `engineSysName` | query | no |  AutomationEngine's system name |
| `engineId` | query | **yes** | AutomationEngine's id |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/engines/{engineId}/modules`

**Get supported modules of an engine**

This API gives the supported modules of an engine.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `engineId` | path | **yes** | The id of the engine. |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/engines/{engineId}/modules/{moduleId}/events`

**Get supported events in a module of a specific engine**

This API gives the supported events in a module of a specific engine.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `engineId` | path | **yes** | The id of the engine. |
| `moduleId` | path | **yes** | The id of the module. |
| _(1 cross-file ref not inlined)_ | | | |

