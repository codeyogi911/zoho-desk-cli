# CustomerHappiness

Source: [`v1.0/CustomerHappiness.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/CustomerHappiness.json) @ `master`

### GET `/api/v1/customerHappinessLinkHolder`

**Get the customer feedback placeholder link**

This API provides an html placeholder to insert the customer feedback link into the reply mail. The link, when clicked by the email recipient, leads them to a feedback form where they can provide their feedback.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `departmentId` | query | **yes** | Mandatory param to fetch the customer-happiness list for a given ID of the department. You can also provide department as @allDepartment@ to |
| `languageCode` | query | no | Localization languageCode of Customer Happiness page to be displayed |
| _(1 cross-file ref not inlined)_ | | | |

