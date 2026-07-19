# ReportIntegration

Source: [`v1.0/ReportIntegration.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/ReportIntegration.json) @ `master`

### GET `/api/v1/reports/fields`

**Get Report Integration Fields**

Retrieve the list of report fields for a specific module for integration.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `module` | query | **yes** | Tab of the Fields to be displayed. Allowed values are @tickets@, @contacts@, @tasks@, @timeEntry@, @accounts@, @solutions@, @products@, @top |
| _(1 cross-file ref not inlined)_ | | | |

