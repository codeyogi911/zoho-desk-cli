# RoutingPreference

Source: [`v1.0/RoutingPreference.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/RoutingPreference.json) @ `master`

### GET `/api/v1/routingPreferences`

**Get Routing Preferences**

This API is used to Get the Routing Preferences for a Department

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `departmentId` | query | **yes** | Department Id |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/routingPreferences`

**Update Routing Preferences**

This API is used to Update the Routing Preferences for a Department

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `assignBacklog` | boolean (nullable) | no | — |
| `assignToOfflineAgents` | boolean (nullable) | no | — |
| `thresholdLimit` | string\|integer (nullable) | no | — |
| `backLogLimit` | string\|integer (nullable) | no | — |
| `isThresholdEnabled` | boolean (nullable) | no | — |
| `isImmediateAssignmentEnabled` | boolean (nullable) | no | — |
| `departmentId` | string\|integer (nullable) | **yes** | — |
| `assignBacklogsBy` | string (nullable) | no | maxLength 100; enum: DUEDATE, CREATEDTIME |
| `freshTicketAssignMode` | string (nullable) | no | maxLength 100; enum: IMMEDIATE, MOVE_TO_BACKLOG |
| `customThresholdVsAgents` | array (nullable) | no | — |
| `isCustomThresholdEnabled` | boolean (nullable) | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

