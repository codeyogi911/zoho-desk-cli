# EmailFailureAlert

Source: [`v1.0/EmailFailureAlert.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/EmailFailureAlert.json) @ `master`

### GET `/api/v1/emailFailureAlerts`

**List email delivery failure alerts**

This API lists the email delivery failure alerts configured in a particular department.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `limit` | query | no | Number of alerts to list |
| `from` | query | no | Index number, starting from which the alerts must be listed |
| `department` | query | **yes** | ID of the department from which the email delivery failure alerts must be fetched. You can pass a specific department ID or @allDepartment@  |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/emailFailureAlerts`

**Clear email delivery failure alerts**

This API deletes all email delivery failure alerts configured in a particular department.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `department` | query | **yes** | ID of the department from which the email delivery failure alerts must be fetched. You can pass a specific department ID or @allDepartment@  |
| _(1 cross-file ref not inlined)_ | | | |

