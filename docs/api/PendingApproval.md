# PendingApproval

Source: [`v1.0/PendingApproval.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/PendingApproval.json) @ `master`

### GET `/api/v1/myPendingApprovals`

**Get my pending approvals**

This API lists the pending approvals for a given user

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `department` | query | **yes** | ID of the department from which pending approvals must be fetched. You can pass a specific department ID or @allDepartment@ in the API reque |
| _(1 cross-file ref not inlined)_ | | | |

