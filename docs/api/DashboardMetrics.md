# DashboardMetrics

Source: [`v1.0/DashboardMetrics.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/DashboardMetrics.json) @ `master`

### GET `/api/v1/dashboards/onholdTickets`

**Get on hold tickets count**

This API fetches the number of tickets that are in the on hold status.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `duration` | query | **yes** | Predefined time range from which the stats must be fetched |
| `agentId` | query | no | ID(s) of the agent(s) whose stats must be fetched |
| `departmentId` | query | no | ID(s) of the department(s) from which the stats must be fetched |
| `teamId` | query | no | ID(s) of the team(s) from which the stats must be fetched |
| `channel` | query | no | Channel through which the tickets were received |
| `groupBy` | query | **yes** | To get customer happiness count via particular group.This value can be @date@ @channel@ @agent@ \| @hour@ |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/dashboards/solvedTickets`

**Get closed tickets count**

This API fetches the number of tickets that are resolved.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `duration` | query | **yes** | Predefined time range from which the stats must be fetched |
| `agentId` | query | no | ID(s) of the agent(s) whose stats must be fetched |
| `departmentId` | query | no | ID(s) of the department(s) from which the stats must be fetched |
| `teamId` | query | no | ID(s) of the team(s) from which the stats must be fetched |
| `channel` | query | no | Channel through which the tickets were received |
| `groupBy` | query | **yes** | To get customer happiness count via particular group.This value can be @date@ @channel@ @agent@ \| @hour@ |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/dashboards/backlogTickets`

**Get unresolved tickets count**

This API fetches the number of tickets that have remained unresolved over a particular period.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `duration` | query | **yes** | Predefined time range from which the stats must be fetched |
| `agentId` | query | no | ID(s) of the agent(s) whose stats must be fetched |
| `departmentId` | query | no | ID(s) of the department(s) from which the stats must be fetched |
| `channel` | query | no | Channel through which the tickets were received |
| `groupBy` | query | **yes** | Key that groups the ticket count according to a particular attribute.This value can be @date@ @channel@ @agent@ |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/dashboards/reopenedTickets`

**Get reopened tickets count**

This API fetches the number of tickets that were reopened in your help desk portal.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `duration` | query | **yes** | Predefined time range from which the stats must be fetched |
| `agentId` | query | no | ID(s) of the agent(s) whose stats must be fetched |
| `departmentId` | query | no | ID(s) of the department(s) from which the stats must be fetched |
| `teamId` | query | no | ID(s) of the team(s) from which the stats must be fetched |
| `channel` | query | no | Channel through which the tickets were received |
| `groupBy` | query | **yes** | To get customer happiness count via particular group.This value can be @date@ @channel@ @agent@ \| @hour@ |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/dashboards/ticketsResolutionTime`

**List resolution times**

This API lists the durations taken to resolve tickets.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `duration` | query | **yes** | Predefined time range from which the stats must be fetched |
| `agentId` | query | no | ID(s) of the agent(s) whose stats must be fetched |
| `departmentId` | query | no | ID(s) of the department(s) from which the stats must be fetched |
| `teamId` | query | no | ID(s) of the team(s) from which the stats must be fetched |
| `channel` | query | no | Channel through which the tickets were received |
| `groupBy` | query | **yes** | To get customer happiness count via particular group.This value can be @date@ @channel@ @agent@ \| @hour@ |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/dashboards/createdTickets`

**Get created tickets count**

This API fetches the number of tickets created in a particular duration.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `duration` | query | **yes** | Predefined time range from which the stats must be fetched |
| `agentId` | query | no | ID(s) of the agent(s) whose stats must be fetched |
| `departmentId` | query | no | ID(s) of the department(s) from which the stats must be fetched |
| `teamId` | query | no | ID(s) of the team(s) from which the stats must be fetched |
| `channel` | query | no | Channel through which the tickets were received |
| `groupBy` | query | **yes** | To get customer happiness count via particular group.This value can be @date@ @channel@ @agent@ \| @hour@ |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/dashboards/responseCount`

**Get total response count**

This API fetches the total number of responses sent/made by your agents.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `duration` | query | **yes** | Predefined time range from which the stats must be fetched |
| `agentId` | query | no | ID(s) of the agent(s) whose stats must be fetched |
| `departmentId` | query | no | ID(s) of the department(s) from which the stats must be fetched |
| `teamId` | query | no | ID(s) of the team(s) from which the stats must be fetched |
| `channel` | query | no | Channel through which the tickets were received |
| `groupBy` | query | **yes** | To get customer happiness count via particular group.This value can be @date@ @channel@ @agent@ \| @hour@ |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/dashboards/responseTime`

**List response times**

This API lists the durations taken to respond to tickets.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `duration` | query | **yes** | Predefined time range from which the stats must be fetched |
| `agentId` | query | no | ID(s) of the agent(s) whose stats must be fetched |
| `departmentId` | query | no | ID(s) of the department(s) from which the stats must be fetched |
| `teamId` | query | no | ID(s) of the team(s) from which the stats must be fetched |
| `channel` | query | no | Channel through which the tickets were received |
| `groupBy` | query | **yes** | To get customer happiness count via particular group.This value can be @date@ @channel@ @agent@ \| @hour@ |
| `isFirstResponse` | query | **yes** | Key that specifies if the response is the first response to the customer question |
| _(1 cross-file ref not inlined)_ | | | |

