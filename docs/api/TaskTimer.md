# TaskTimer

Source: [`v1.0/TaskTimer.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/TaskTimer.json) @ `master`

### GET `/api/v1/tasks/{activityId}/timer`

**Get Task Timer**

This API fetches the time elapsed in the task timer, along with the current state

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `activityId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/tasks/{taskId}/timer`

**Performs Task Timer actions**

This API performs timer-related actions, such as START, STOP, PAUSE and RESUME

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `action` | query | **yes** |  Action of the timer.Supported actions are @START@, @STOP@, @PAUSE@ and @RESUME@ |
| `taskId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/tasks/{entityId}/activeTimer`

**List task timers**

This API fetches the details of timers currently active in a task.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Secondary information related to the timers. Value supported is @owner@. |
| `limit` | query | no | Number of timers to fetch |
| `from` | query | no | Index number, starting from which the timers must be fetched |
| `entityId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

