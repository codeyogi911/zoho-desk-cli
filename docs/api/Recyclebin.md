# Recyclebin

Source: [`v1.0/Recyclebin.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/Recyclebin.json) @ `master`

### POST `/api/v1/recycleBin/restore`

**Restore deleted resources**

This API restores the deleted resources specified in the API request. Additionally, the parent resources are also restored. 

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `isChildNeedToBeRestored` | boolean (nullable) | no | — |
| `ids` | $ref | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/recycleBin/restoreAll`

**Restore all resources from Recycle Bin**

This API restores all deleted resources from the Recycle Bin.


### GET `/api/v1/recycleBin`

**List deleted resources**

This API lists a particular number of deleted resources, based on the limit specified.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Additional information related to the resources. Values allowed are: @department@ and @deletedBy@. You can pass multiple values by separatin |
| `departmentId` | query | no | ID of the department to which the deleted resources belong. |
| `limit` | query | no | Number of resources to list. The default value is 10 and the maximum value supported is 100. |
| `from` | query | no | Index number, starting from which the resources must be fetched. |
| `moduleId` | query | no | ID of the module to which the deleted resources belong. |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/recycleBin/delete`

**Delete resources from Recycle Bin**

This API permanently deletes the resources specified in the API request. Additionally, the child resources are also permanently deleted.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `ids` | $ref | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/recycleBin/deleteAll`

**Delete all resources from Recycle Bin**

This API permanently deletes all resources from the Recycle Bin.

