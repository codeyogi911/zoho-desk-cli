# Backup

Source: [`v1.0/Backup.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/Backup.json) @ `master`

### POST `/api/v1/bulkExport`

**Initiate Bulk Export**

To initiate module Exports.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `modifiedAfter` | string (nullable) | no | maxLength 100 |
| `exportTimeFilter` | object (nullable) | no | — |
| `callBackUrl` | string (nullable) | no | maxLength 100 |
| `apiNameAsHeader` | boolean (nullable) | no | — |
| `criteria` | $ref | no | — |
| `module` | string (nullable) | **yes** | maxLength 100; enum: tickets, contacts, departments, agents, products, accounts, tasks, timeEntry |
| `fields` | array (nullable) | no | — |
| `limitPerFile` | string\|integer (nullable) | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/bulkExport/{exportId}`

**Get Bulk Export**

To get Bulk Export details.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `exportId` | path | **yes** | the id of the export which was initiated for first time |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/downloadBulkExportFile`

**Download Bulk Export File**

To download the exported data as a ZIP file

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `exportId` | path | **yes** | the id of the export which was initiated for first time |
| _(1 cross-file ref not inlined)_ | | | |

