# SkillType

Source: [`v1.0/SkillType.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/SkillType.json) @ `master`

### GET `/api/v1/skillTypes`

**List all Skill Types**

This API Lists all Skill Types in a department

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `mappedSkillsStatus` | query | no | Filter skill types by associated skills status, allowed values @ACTIVE@ and @INACTIVE@ |
| `departmentId` | query | no | Department Id |
| `limit` | query | no | Number of skilltypes to list, @allowed minimum value 1, maximum value 100,default is 100@ |
| `from` | query | no | Index number, starting from which the skills must be listed |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/skillTypes`

**Create Skill Type**

This API Creates a Skill Type

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `departmentId` | string\|integer (nullable) | **yes** | — |
| `name` | string (nullable) | **yes** | maxLength 50 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/skillTypes/{skillTypeId}`

**Get details of a Skill Type**

This API Gets the details of a Skill Type

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `skillTypeId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### DELETE `/api/v1/skillTypes/{skillTypeId}`

**Delete a Skill Type**

This API Deletes a Skill Type

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `skillTypeId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/skillTypes/{skillTypeId}`

**Update a Skill Type**

This API Updates a Skill Type

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `skillTypeId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `name` | string (nullable) | no | maxLength 50 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

