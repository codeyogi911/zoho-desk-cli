# Finance

Source: [`v1.0/Finance.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/Finance.json) @ `master`

### GET `/api/v1/zohoFinance/{financeService}/invoices`

**List invoices**

To list invoices.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `deskEntityId` | query | **yes** | To fetch invoice by desk contact or account or ticket id |
| `pageNumber` | query | no | page number |
| `departmentId` | query | no | Department Id |
| `deskModuleName` | query | **yes** | Desk Module Name: Contacts or Cases or Accounts |
| `status` | query | no | To fetch invoice by status, Available status are sent, draft, overdue, paid, void, unpaid, partially_paid and viewed |
| `financeService` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/zohoFinance/{financeService}/estimates`

**List estimates**

To list estimates.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `deskEntityId` | query | **yes** | To fetch invoice by desk contact or account or ticket id |
| `pageNumber` | query | no | page number |
| `deskModuleName` | query | **yes** | Desk Module Name: Contacts or Cases or Accounts |
| `status` | query | no | To fetch invoice by status, Available status are sent, draft, overdue, paid, void, unpaid, partially_paid and viewed |
| `financeService` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/zohoFinance/{financeService}/estimates/{id}`

**Update estimate status **

This will update status of estimate.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `financeService` | path | **yes** | — |
| `id` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `status` | string (nullable) | **yes** | maxLength 100; enum: sent |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### PATCH `/api/v1/zohoFinance/{financeService}/invoices/{id}`

**Update invoice status **

This will update status of invoice.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `financeService` | path | **yes** | — |
| `id` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `status` | string (nullable) | **yes** | maxLength 100; enum: sent |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/zohoFinance/{financeService}/invoices/markAsSent`

**MarkAllInvoicesSent**

This will update status of invoice to sent.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `financeService` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `ids` | array (nullable) | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/finance/invoices/{id}/tickets`

**Get tickets for invoices**

To get associated tickets for invoice id.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `id` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

