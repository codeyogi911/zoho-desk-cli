# ValidationRuleCriteria

Source: [`v1.0/ValidationRuleCriteria.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/ValidationRuleCriteria.json) @ `master`

### GET `/api/v1/layouts/{layoutId}/validationRules/criteriaFields`

**Get Validation Rule Criteria**

This API lists the fields that can be used in criteria of a specified module in validation rules. Available pre-defined values may contain ${EMPTY}, ${NOTEMPTY}, ${OPEN}, ${CLOSED}, ${CURRENTTIME}. Available types are Text, Date, DateTime, Text, Boolean and Arithmetic.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `category` | query | **yes** | Category for getting the field criteria for primary or secondary fields |
| `layoutId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

