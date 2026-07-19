# TimeTracking

Source: [`v1.0/TimeTracking.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/TimeTracking.json) @ `master`

### GET `/api/v1/timeTrackSettings`

**Get TimeTrack Settings**

This API fetches the details of the TimeTrack Settings configured in your helpdesk.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `depId` | query | **yes** | ID of the department |
| _(1 cross-file ref not inlined)_ | | | |


### PUT `/api/v1/timeTrackSettings`

**Update TimeTrackSettings**

This API updates an existing TimeTracking configuration.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `ticketPreference` | object (nullable) | no | — |
| `billingType` | string (nullable) | no | Type of billing configured. Values supported are @FIXED_COST_FOR_TICKETS@ @FIXED_COST_FOR_AGENTS@ @SPECIFIC_COST_PER_AGENT@ and @SPECIFIC_COST_PER_PROFILE@ ; enum: FIXED_COST_FOR_TICKETS, FIXED_COST_FOR_AGENTS, SPECIFIC_COST_PER_AGENT, SPECIFIC_COST_PER_PROFILE,  |
| `activityPreference` | object (nullable) | no | — |
| `fixedCost` | number\|string (nullable) | no | Cost fixed for either billing category - by ticket or by agent. |
| `profiles` | object (nullable) | no | — |
| `depId` | string\|integer (nullable) | **yes** | ID of the department in which time tracking must be enabled or disabled. |
| `isTimeTracking` | boolean (nullable) | **yes** | Time tracking refers to the process of recording the time agents take to resolve tickets. This information can be recorded manually or automatically, based on y |
| `isBillable` | boolean (nullable) | no | Key that returns if the time tracked is billable or not. |
| `agents` | object (nullable) | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/timeTrackSettings`

**Create TimeTrackSettings**

This API adds a TimeTracking configuration to your helpdesk.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `ticketPreference` | object (nullable) | no | — |
| `billingType` | string (nullable) | no | Type of billing configured. Values supported are @FIXED_COST_FOR_TICKETS@ @FIXED_COST_FOR_AGENTS@ @SPECIFIC_COST_PER_AGENT@ and @SPECIFIC_COST_PER_PROFILE@ ; enum: FIXED_COST_FOR_TICKETS, FIXED_COST_FOR_AGENTS, SPECIFIC_COST_PER_AGENT, SPECIFIC_COST_PER_PROFILE,  |
| `activityPreference` | object (nullable) | no | — |
| `fixedCost` | number\|string (nullable) | no | Cost fixed for either billing category - by ticket or by agent. |
| `profiles` | object (nullable) | no | — |
| `depId` | string\|integer (nullable) | **yes** | ID of the department in which time tracking must be enabled or disabled. |
| `isTimeTracking` | boolean (nullable) | **yes** | Time tracking refers to the process of recording the time agents take to resolve tickets. This information can be recorded manually or automatically, based on y |
| `isBillable` | boolean (nullable) | no | Key that returns if the time tracked is billable or not. |
| `agents` | object (nullable) | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/timeTrackHistory`

**List history details of billing TimeTrack Settings**

This API fetches the history of changes made to the billing preferences in time tracking settings. The different events supported are @BILLING_PREFERENCE_ENABLED@, @BILLING_PREFERENCE_DISABLED@, @BILLING_TYPE_SELECTED@, @BILLING_TYPE_CHANGED@, @FIXED_COST_ENTERED@, @FIXED_COST_EDITED@, @AGENT_ADDED@, @AGENT_COST_EDITED@, @AGENT_DELETED@, @PROFILE_ADDED@, @PROFILE_COST_EDITED@, and @PROFILE_DELETED@.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `depId` | query | **yes** | ID of the department |
| _(1 cross-file ref not inlined)_ | | | |

