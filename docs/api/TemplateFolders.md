# TemplateFolders

Source: [`v1.0/TemplateFolders.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/TemplateFolders.json) @ `master`

### GET `/api/v1/templateFolders`

**Listing Template Folders**

List all Template Folders in alphabetical order

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `departmentId` | query | **yes** | the corresponding department to be fetched |
| `limit` | query | no | number of folders to be retrieved Range 1-50, @DEFAULT 50@ |
| `from` | query | no | from index, @DEFAULT 1@ |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/templateFolders`

**Adding a Template Folder**

Adding a Template Folder

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `folderDesc` | string (nullable) | no | maxLength 32000 |
| `folderAccessDetails` | object (nullable) | **yes** | — |
| `departmentId` | string\|integer (nullable) | **yes** | — |
| `folderName` | string (nullable) | **yes** | maxLength 250 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/templateFolders/{folderId}`

**Getting a single Template Folder**

Listing a particular Template Folder

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `folderId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PUT `/api/v1/templateFolders/{folderId}`

**Updating a Template Folder**

Updating a Template Folder

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `folderId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `folderDesc` | string (nullable) | no | maxLength 32000 |
| `folderAccessDetails` | object (nullable) | no | — |
| `departmentId` | string\|integer (nullable) | no | — |
| `folderName` | string (nullable) | no | maxLength 250 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### DELETE `/api/v1/templateFolders/{folderId}`

**Delete Template Folder**

Delete a Template Folder

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `folderId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

