# DependencyMappings

Source: [`v1.0/DependencyMappings.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/DependencyMappings.json) @ `master`

### GET `/api/v1/availableDependencyMappings`

**Get possible dependency mappings in a layout**

This API fetches the parent and child fields using which you can configure dependency mappings in a layout.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `layoutId` | query | **yes** | ID of the layout in which the dependency is mapped |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/dependencyMappings`

**List dependency mappings in a layout**

This API lists the dependency mappings configured in a layout. 

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `layoutId` | query | **yes** | ID of the layout in which the dependency is mapped |
| _(1 cross-file ref not inlined)_ | | | |

