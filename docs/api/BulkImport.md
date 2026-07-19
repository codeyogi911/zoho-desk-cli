# BulkImport

Source: [`v1.0/BulkImport.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/BulkImport.json) @ `master`

### GET `/api/v1/bulkImport/{bulkImportId}/sampleData`

**Get BulkImport Sample Data**

This API fetches sample data for a bulk import request, including headers and sample records for specified modules.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `bulkImportId` | path | **yes** | — |
| `modules` | query | **yes** | Api Name of the module to be migrated, Allowed modules are @accounts@, @contacts@, @tickets@, @tasks@, @calls@, @events@, @products@, @artic |
| _(1 cross-file ref not inlined)_ | | | |

