# SkillConfiguration

Source: [`v1.0/SkillConfiguration.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/SkillConfiguration.json) @ `master`

### GET `/api/v1/skillConfiguration`

**Get Skill Configuration**

This API gets Configuration of Skill in a Department

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `departmentId` | query | **yes** | Department Id |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/skillConfiguration`

**Update Skill Configuration**

This API updates Configuration of Skill in a Department

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `autoSkillStamping` | string (nullable) | no | maxLength 100; enum: ACTIVE, INACTIVE |
| `departmentId` | string\|integer (nullable) | **yes** | — |
| `attachSkillsOption` | string (nullable) | no | maxLength 100; enum: AT_FIRST, AT_THE_END, BY_SKILL_ORDER |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

