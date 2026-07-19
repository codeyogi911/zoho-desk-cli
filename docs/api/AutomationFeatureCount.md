# AutomationFeatureCount

Source: [`v1.0/AutomationFeatureCount.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/AutomationFeatureCount.json) @ `master`

### GET `/api/v1/automationFeatureCount`

**Get Automation Feature Count**

This API is used to Get Automation Feature Limits, For BusinessHours and HoldiayList, There are no mandatory params, For Workflows valid and mandatory params are @module@ and @departmentId@, Valid module param values for Workflows are @tickets@,@contacts@,@contracts@,@accounts@,@tasks@,@products@,@timeEntry@. For Skills and SkillTye @departmentId@ is mandatory param

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `feature` | query | **yes** | Feature, allowed values @businesshours@,@holidaylist@,@Skills@,@SkillType@,@workflows@,@blueprints@,@automationAlerts@,@fieldUpdates@,@autom |
| `departmentId` | query | **yes** | Department Id |
| `module` | query | **yes** | Module, allowed values @tickets@,@contacts@,@contracts@,@accounts@,@tasks@,@products@,@timeEntry@,@events@,@calls@,@customModule@ |
| _(1 cross-file ref not inlined)_ | | | |

