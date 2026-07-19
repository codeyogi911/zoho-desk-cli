# CustomView

Source: [`v1.0/CustomView.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/CustomView.json) @ `master`

### PUT `/api/v1/lastAccessedView/{cvId}`

**Update Last Accessed View**

This API updates the view last accessed by the user in the module and department specified in the request.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `departmentId` | query | no | ID of the department in which the view(s) is (are) configured. |
| `cvId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/views/{cvId}/star`

**Add Starred View**

This API stars a view, enabling quick access to the view.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `departmentId` | query | no | ID of the department in which the view(s) is (are) configured. |
| `cvId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/lastAccessedView`

**Get Last Accessed View**

This API fetches the view last accessed by the user in the module and department specified in the request.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `departmentId` | query | no | ID of the department in which the view(s) is (are) configured. |
| `module` | query | **yes** | Allowed values are : @tickets@, @tasks@,@contacts@, @accounts@,@contacts@, @products@ ,@activities@,@calls@,@events@. |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/starredViews/{cvId}/unstar`

**Remove Starred View**

This API unstars a view, disabling quick access to the view.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `departmentId` | query | no | ID of the department in which the view(s) is (are) configured. |
| `cvId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PUT `/api/v1/starredViews/order`

**Update Starred View order - Reorder**

This API helps reorder the starred views in a module.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `module` | query | **yes** | Allowed values are : @tickets@, @tasks@,@contacts@, @accounts@,@contacts@, @products@ ,@activities@,@calls@,@events@. |
| `departmentId` | query | no | ID of the department in which the view(s) is (are) configured. |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `starredViewIds` | $ref | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/views`

**List Views**

This API lists the different views configured for a specific module or for all modules in your help desk portal.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `module` | query | **yes** | Module Name (for which the view configured and need to be fetched) |
| `departmentId` | query | no | ID of the department in which the view(s) is (are) configured. |
| `featureFlags` | header | no | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/starredViews`

**List Starred Views**

This API lists the starred views in a module. Number of resources in the starred view is displayed only for the Tickets module.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `module` | query | **yes** | Allowed values are : @tickets@, @tasks@,@contacts@, @accounts@,@contacts@, @products@ ,@activities@,@calls@,@events@. |
| `departmentId` | query | no | ID of the department in which the view(s) is (are) configured. |
| `featureFlags` | header | no | — |
| _(1 cross-file ref not inlined)_ | | | |

