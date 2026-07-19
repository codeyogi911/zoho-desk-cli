# Search

Source: [`v1.0/Search.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/Search.json) @ `master`

### GET `/api/v1/tickets/search`

**Search Tickets**

This API searches for tickets in your help desk.<br/> You can provide multiple values separated by commas, and the search will be performed on the field using any of the provided values. <br/><br/> <a href='#Search'>Learn more about search and how it works.</a>

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `ticketNumber` | query | no | The ticket's serial number !@exact match@! |
| `accountName` | query | no | Name of the account associated with the ticket !@wildcard search@! !@empty check@! !@not empty check@! |
| `subject` | query | no | Subject of the ticket !@wildcard search@! |
| `departmentId` | query | no | ID of the department from which the entity must be fetched. If the ID is not passed, then searches in all permitted departments !@exact matc |
| `channel` | query | no | The channel through which the ticket was received !@exact match@! !@empty check@! !@not empty check@! |
| `customerResponseTimeRange` | query | no | Key that filters tickets in which customer responses were recorded in a particular period of time. !Enter the from and to dates in the ISO d |
| `description` | query | no | Description of the ticket !@wildcard search@! |
| `productName` | query | no | Name of the product associated with the ticket !@wildcard search@! !@empty check@! !@not empty check@! |
| `_all` | query | no | Key that includes all the columns in the tickets module for search !@wildcard search@! |
| `limit` | query | no | Specifies the number of tickets to be fetched. !@default : 10@! |
| `from` | query | no | The starting index for fetching results. !@default : 0@! !@starts from 0@! |
| `dueDateRange` | query | no | Key that filters tickets due in a particular period of time. !Enter the from and to dates in the ISO date format of yyyy-MM-ddThh:mm:ss.SSSZ |
| `sortBy` | query | no | SortBy can be: !@relevance@,! !@modifiedTime@,! !@createdTime@,! !@customerResponseTime@! To specify sorting order, use as given below: !For |
| `id` | query | no | ID of the ticket !@exact match@!  |
| `tag` | query | no | The tag associated with the ticket !@wildcard search@! !@empty check@! !@not empty check@! |
| `productId` | query | no | ID of the product associated with the ticket !@exact match@! |
| `contactId` | query | no | ID of the contact who raised the ticket !@exact match@!  |
| `contactName` | query | no | The name of the contact who raised the ticket !@wildcard search@! |
| `createdTimeRange` | query | no | Key that filters tickets created in a particular period of time. !Enter the from and to dates in the ISO date format of yyyy-MM-ddThh:mm:ss. |
| `priority` | query | no | Priority of the ticket !@exact match@! |
| `assigneeId` | query | no | ID of the agent who is assigned to resolve the ticket !@exact match@! |
| `accountId` | query | no | ID of the account associated with the ticket !@exact match@! |
| `modifiedTimeRange` | query | no | Key that filters tickets modified in a particular period of time. !Enter the from and to dates in the ISO date format of yyyy-MM-ddThh:mm:ss |
| `category` | query | no | The category of the ticket !@wildcard search@! !@empty check@! !@not empty check@! |
| `status` | query | no | Status of the ticket inclusive of custom status. example: 1. status=open,in progress 2. status=${open} !@exact match@! |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/{moduleApiName}/search`

**Search  Records**

This API searches for records in your help desk.<br/> You can provide multiple values separated by commas, and the search will be performed on the field using any of the provided values.<br/><br/> <a href='#Search'>Learn more about search and how it works.</a>

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `createdTimeRange` | query | no | Key that filters tickets created in a particular period of time. !Enter the from and to dates in the ISO date format of yyyy-MM-ddThh:mm:ss. |
| `limit` | query | no | Specifies the number of tickets to be fetched. !@default : 10@! |
| `from` | query | no | The starting index for fetching results. !@default : 0@! !@starts from 0@! |
| `sortBy` | query | no | SortBy can be: !@relevance@,! !@modifiedTime@,! !@createdTime@! To specify sorting order, use as given below: !For descending order: sortBy= |
| `modifiedTimeRange` | query | no | Key that filters tickets modified in a particular period of time. !Enter the from and to dates in the ISO date format of yyyy-MM-ddThh:mm:ss |
| `_all` | query | no | Key that includes all the columns in the tickets module for search !@wildcard search@! |
| `moduleApiName` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/calls/search`

**Search Calls**

This API searches for the calls in your help desk portal.<br/> You can provide multiple values separated by commas, and the search will be performed on the field using any of the provided values.<br/><br/> <a href='#Search'>Learn more about search and how it works.</a>

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `ticketNumber` | query | no | The ticket's serial number !@exact match@! |
| `startDateRange` | query | no | Key that filters calls that were made in a particular period. !Enter the from and to dates in the ISO date format of yyyy-MM-ddThh:mm:ss.SSS |
| `subject` | query | no | Subject of the ticket !@wildcard search@! |
| `departmentId` | query | no | ID of the department from which the entity must be fetched. If the ID is not passed, then searches in all permitted departments !@exact matc |
| `createdTimeRange` | query | no | Key that filters tickets created in a particular period of time. !Enter the from and to dates in the ISO date format of yyyy-MM-ddThh:mm:ss. |
| `priority` | query | no | Priority of the ticket !@exact match@! |
| `_all` | query | no | Key that includes all the columns in the tickets module for search !@wildcard search@! |
| `limit` | query | no | Specifies the number of tickets to be fetched. !@default : 10@! |
| `from` | query | no | The starting index for fetching results. !@default : 0@! !@starts from 0@! |
| `modifiedTimeRange` | query | no | Key that filters tickets modified in a particular period of time. !Enter the from and to dates in the ISO date format of yyyy-MM-ddThh:mm:ss |
| `sortBy` | query | no | SortBy can be: !@relevance@,! !@modifiedTime@,! !@createdTime@! To specify sorting order, use as given below: !For descending order: sortBy= |
| `id` | query | no | ID of the ticket !@exact match@!  |
| `status` | query | no | Status of the ticket inclusive of custom status. example: 1. status=open,in progress 2. status=${open} !@exact match@! |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/accounts/search`

**Search Accounts**

This API searches for accounts in your help desk.<br/> You can provide multiple values separated by commas, and the search will be performed on the field using any of the provided values. <br/><br/> <a href='#Search'>Learn more about search and how it works.</a>

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `accountName` | query | no | Name of the account associated with the ticket !@wildcard search@! !@empty check@! !@not empty check@! |
| `createdTimeRange` | query | no | Key that filters tickets created in a particular period of time. !Enter the from and to dates in the ISO date format of yyyy-MM-ddThh:mm:ss. |
| `limit` | query | no | Specifies the number of tickets to be fetched. !@default : 10@! |
| `from` | query | no | The starting index for fetching results. !@default : 0@! !@starts from 0@! |
| `modifiedTimeRange` | query | no | Key that filters tickets modified in a particular period of time. !Enter the from and to dates in the ISO date format of yyyy-MM-ddThh:mm:ss |
| `sortBy` | query | no | SortBy can be: !@relevance@,! !@modifiedTime@,! !@createdTime@,! !@accountName@! To specify sorting order, use as given below: !For descendi |
| `id` | query | no | ID of the ticket !@exact match@!  |
| `_all` | query | no | Key that includes all the columns in the tickets module for search !@wildcard search@! |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/articles/search`

**Search Articles**

This API searches for help articles in your help desk.<br/> You can provide multiple values separated by commas, and the search will be performed on the field using any of the provided values.<br/><br/> <a href='#Search'>Learn more about search and how it works.</a>

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `departmentId` | query | no | ID of the department from which the entity must be fetched. If the ID is not passed, then searches in all permitted departments !@exact matc |
| `createdTimeRange` | query | no | Key that filters tickets created in a particular period of time. !Enter the from and to dates in the ISO date format of yyyy-MM-ddThh:mm:ss. |
| `limit` | query | no | Specifies the number of tickets to be fetched. !@default : 10@! |
| `from` | query | no | The starting index for fetching results. !@default : 0@! !@starts from 0@! |
| `modifiedTimeRange` | query | no | Key that filters tickets modified in a particular period of time. !Enter the from and to dates in the ISO date format of yyyy-MM-ddThh:mm:ss |
| `sortBy` | query | no | SortBy can be: !@relevance@,! !@modifiedTime@,! !@createdTime@! To specify sorting order, use as given below: !For descending order: sortBy= |
| `id` | query | no | ID of the ticket !@exact match@!  |
| `title` | query | no | title of the help article !@wildcard search@! |
| `categoryId` | query | no | ID of the Category  |
| `_all` | query | no | Key that includes all the columns in the tickets module for search !@wildcard search@! |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/products/search`

**Search Products**

This API searches for the products in your help desk portal.<br/> You can provide multiple values separated by commas, and the search will be performed on the field using any of the provided values.<br/><br/> <a href='#Search'>Learn more about search and how it works.</a>

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `contactId` | query | no | ID of the contact who raised the ticket !@exact match@!  |
| `departmentId` | query | no | ID of the department from which the entity must be fetched. If the ID is not passed, then searches in all permitted departments !@exact matc |
| `createdTimeRange` | query | no | Key that filters tickets created in a particular period of time. !Enter the from and to dates in the ISO date format of yyyy-MM-ddThh:mm:ss. |
| `productName` | query | no | Name of the product associated with the ticket !@wildcard search@! !@empty check@! !@not empty check@! |
| `_all` | query | no | Key that includes all the columns in the tickets module for search !@wildcard search@! |
| `accountId` | query | no | ID of the account associated with the ticket !@exact match@! |
| `productCode` | query | no | Code of the product !@wildcard search@! !@empty check@! !@not empty check@! |
| `limit` | query | no | Specifies the number of tickets to be fetched. !@default : 10@! |
| `from` | query | no | The starting index for fetching results. !@default : 0@! !@starts from 0@! |
| `modifiedTimeRange` | query | no | Key that filters tickets modified in a particular period of time. !Enter the from and to dates in the ISO date format of yyyy-MM-ddThh:mm:ss |
| `sortBy` | query | no | SortBy can be: !@relevance@,! !@modifiedTime@,! !@createdTime@,! !@productName@! To specify sorting order, use as given below: !For descendi |
| `id` | query | no | ID of the ticket !@exact match@!  |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/contacts/search`

**Search Contacts**

This API searches for contacts in your help desk.<br/> You can provide multiple values separated by commas, and the search will be performed on the field using any of the provided values. <br/><br/> <a href='#Search'>Learn more about search and how it works.</a>

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `lastName` | query | no | Last name of the contact !@wildcard search@! |
| `firstName` | query | no | First name of the contact !@wildcard search@! !@empty check@! !@not empty check@! |
| `accountName` | query | no | Name of the account associated with the ticket !@wildcard search@! !@empty check@! !@not empty check@! |
| `createdTimeRange` | query | no | Key that filters tickets created in a particular period of time. !Enter the from and to dates in the ISO date format of yyyy-MM-ddThh:mm:ss. |
| `limit` | query | no | Specifies the number of tickets to be fetched. !@default : 10@! |
| `fullName` | query | no | Full name of the contact !@wildcard search@! |
| `from` | query | no | The starting index for fetching results. !@default : 0@! !@starts from 0@! |
| `sortBy` | query | no | SortBy can be: !@relevance@,! !@modifiedTime@,! !@createdTime@,! !@lastName@,! !@firstName@! To specify sorting order, use as given below: ! |
| `modifiedTimeRange` | query | no | Key that filters tickets modified in a particular period of time. !Enter the from and to dates in the ISO date format of yyyy-MM-ddThh:mm:ss |
| `id` | query | no | ID of the ticket !@exact match@!  |
| `_all` | query | no | Key that includes all the columns in the tickets module for search !@wildcard search@! |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/activities/search`

**Search Activities**

This API searches for the activities in your help desk portal.<br/> You can provide comma-separated values, which will perform the search on the field using any of the provided values.<br/><br/> <a href='#Search'>Learn more about search and how it works.</a>

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `ticketNumber` | query | no | The ticket's serial number !@exact match@! |
| `subject` | query | no | Subject of the ticket !@wildcard search@! |
| `departmentId` | query | no | ID of the department from which the entity must be fetched. If the ID is not passed, then searches in all permitted departments !@exact matc |
| `createdTimeRange` | query | no | Key that filters tickets created in a particular period of time. !Enter the from and to dates in the ISO date format of yyyy-MM-ddThh:mm:ss. |
| `priority` | query | no | Priority of the ticket !@exact match@! |
| `assigneeId` | query | no | ID of the agent who is assigned to resolve the ticket !@exact match@! |
| `_all` | query | no | Key that includes all the columns in the tickets module for search !@wildcard search@! |
| `limit` | query | no | Specifies the number of tickets to be fetched. !@default : 10@! |
| `from` | query | no | The starting index for fetching results. !@default : 0@! !@starts from 0@! |
| `modifiedTimeRange` | query | no | Key that filters tickets modified in a particular period of time. !Enter the from and to dates in the ISO date format of yyyy-MM-ddThh:mm:ss |
| `sortBy` | query | no | SortBy can be: !@relevance@,! !@modifiedTime@,! !@createdTime@! To specify sorting order, use as given below: !For descending order: sortBy= |
| `id` | query | no | ID of the ticket !@exact match@!  |
| `status` | query | no | Status of the ticket inclusive of custom status. example: 1. status=open,in progress 2. status=${open} !@exact match@! |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/search`

**Search across modules**

This API returns information from all modules or a specific module, based on the value of the module query param.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `searchStr` | query | no | Keyword or phrase to search |
| `module` | query | no | Module to search in: @tickets@, @accounts@, @contacts@ or @tasks@. The default response includes all modules. |
| `departmentId` | query | no | ID of the department from which the entity must be fetched. If the ID is not passed, then searches in all permitted departments !@exact matc |
| `limit` | query | no | Specifies the number of tickets to be fetched. !@default : 10@! |
| `from` | query | no | The starting index for fetching results. !@default : 0@! !@starts from 0@! |
| `sortBy` | query | no | Sort by a specific attribute: @relevance@ or @modifiedTime@ |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/tasks/search`

**Search Tasks**

This API searches for tasks in your help desk.<br/> You can provide multiple values separated by commas, and the search will be performed on the field using any of the provided values. <br/><br/> <a href='#Search'>Learn more about search and how it works.</a>

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `ticketNumber` | query | no | The ticket's serial number !@exact match@! |
| `subject` | query | no | Subject of the ticket !@wildcard search@! |
| `departmentId` | query | no | ID of the department from which the entity must be fetched. If the ID is not passed, then searches in all permitted departments !@exact matc |
| `createdTimeRange` | query | no | Key that filters tickets created in a particular period of time. !Enter the from and to dates in the ISO date format of yyyy-MM-ddThh:mm:ss. |
| `priority` | query | no | Priority of the ticket !@exact match@! |
| `_all` | query | no | Key that includes all the columns in the tickets module for search !@wildcard search@! |
| `limit` | query | no | Specifies the number of tickets to be fetched. !@default : 10@! |
| `from` | query | no | The starting index for fetching results. !@default : 0@! !@starts from 0@! |
| `modifiedTimeRange` | query | no | Key that filters tickets modified in a particular period of time. !Enter the from and to dates in the ISO date format of yyyy-MM-ddThh:mm:ss |
| `dueDateRange` | query | no | Key that filters tickets due in a particular period of time. !Enter the from and to dates in the ISO date format of yyyy-MM-ddThh:mm:ss.SSSZ |
| `sortBy` | query | no | SortBy can be: !@relevance@,! !@modifiedTime@,! !@createdTime@! To specify sorting order, use as given below: !For descending order: sortBy= |
| `id` | query | no | ID of the ticket !@exact match@!  |
| `status` | query | no | Status of the ticket inclusive of custom status. example: 1. status=open,in progress 2. status=${open} !@exact match@! |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/events/search`

**Search Events**

This API searches for the events in your help desk portal.<br/> You can provide multiple values separated by commas, and the search will be performed on the field using any of the provided values.<br/><br/> <a href='#Search'>Learn more about search and how it works.</a>

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `ticketNumber` | query | no | The ticket's serial number !@exact match@! |
| `startDateRange` | query | no | Key that filters calls that were made in a particular period. !Enter the from and to dates in the ISO date format of yyyy-MM-ddThh:mm:ss.SSS |
| `subject` | query | no | Subject of the ticket !@wildcard search@! |
| `departmentId` | query | no | ID of the department from which the entity must be fetched. If the ID is not passed, then searches in all permitted departments !@exact matc |
| `createdTimeRange` | query | no | Key that filters tickets created in a particular period of time. !Enter the from and to dates in the ISO date format of yyyy-MM-ddThh:mm:ss. |
| `priority` | query | no | Priority of the ticket !@exact match@! |
| `_all` | query | no | Key that includes all the columns in the tickets module for search !@wildcard search@! |
| `limit` | query | no | Specifies the number of tickets to be fetched. !@default : 10@! |
| `from` | query | no | The starting index for fetching results. !@default : 0@! !@starts from 0@! |
| `modifiedTimeRange` | query | no | Key that filters tickets modified in a particular period of time. !Enter the from and to dates in the ISO date format of yyyy-MM-ddThh:mm:ss |
| `sortBy` | query | no | SortBy can be: !@relevance@,! !@modifiedTime@,! !@createdTime@! To specify sorting order, use as given below: !For descending order: sortBy= |
| `id` | query | no | ID of the ticket !@exact match@!  |
| `status` | query | no | Status of the ticket inclusive of custom status. example: 1. status=open,in progress 2. status=${open} !@exact match@! |
| _(1 cross-file ref not inlined)_ | | | |

