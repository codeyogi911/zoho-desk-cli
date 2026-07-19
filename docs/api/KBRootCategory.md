# KBRootCategory

Source: [`v1.0/KBRootCategory.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/KBRootCategory.json) @ `master`

### POST `/api/v1/kbRootCategories/{rootCategoryId}/reviewOwners/remove`

**Remove review owner**

This API removes review owners of a root category in your helpdesk

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `rootCategoryId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `reviewOwnerIds` | $ref | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/kbRootCategories/{rootCategoryId}`

**Get root category**

This API fetches the details of a root category.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `rootCategoryId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/kbRootCategories`

**List root categories**

This API lists a particular number of root categories, based on the limit defined.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Additional information related to the category. Values allowed are: publicArticlesCount, allArticlesCount, publishedArticleCount, allArticle |
| `isReviewEnabled` | query | no | Key that specifies whether the category must be reviewed or not |
| `departmentId` | query | no | ID of the department associated with the category |
| `sortBy` | query | no | Key that sorts the categories, based on a specific attribute: name or order |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/kbRootCategories`

**Create root category**

This API creates a root category (i.e., parent category) in your knowledge base.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `articleViewType` | string (nullable) | **yes** | View to apply while listing help articles. Values allowed are: LISTVIEW and OVERVIEW.; maxLength 100; enum: LISTVIEW, OVERVIEW |
| `visibility` | string (nullable) | **yes** | Visibility setting of the category. Values allowed are: AGENTS, GROUP_USERS, ALL_USERS, NONE, and PRIVATE_IP.; maxLength 100; enum: ALL_USERS, AGENTS, GROUP_USERS, PRIVATE_IP, NONE |
| `description` | string (nullable) | **yes** | A brief description of the category; maxLength 100 |
| `feedbackTicketConversionPreference` | $ref | no | — |
| `associatedDepartmentIds` | array (nullable) | no | — |
| `isReviewEnabled` | boolean (nullable) | **yes** | Key that specifies whether the category must be reviewed or not |
| `translations` | $ref | **yes** | — |
| `moderationType` | string (nullable) | no | Type of moderation applied to the category. Values allowed are: @NONE@, @ALL_ACTION@, @FIRST_ACTION@; maxLength 100; enum: FIRST_ACTION, ALL_ACTION, NONE |
| `groupIds` | array (nullable) | **yes** | — |
| `name` | string (nullable) | **yes** | Name of the category; maxLength 100 |
| `ipAddresses` | array (nullable) | **yes** | — |
| `primaryDepartmentId` | string\|integer (nullable) | **yes** | ID of the department to which the category belongs |
| `logoId` | string\|integer (nullable) | **yes** | ID of the logo to set for the category |
| `status` | string (nullable) | **yes** | Activation status of the category; maxLength 100; enum: SHOW_IN_HELPCENTER, HIDE_IN_HELPCENTER |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/kbRootCategories/{rootCategoryId}/moderators/add`

**Add moderators**

This API adds moderators to a root category in your helpdesk.<br/><br/>_Note_:<br/>Moderators act as designated agents within the primary department with access to the Moderation Panel. They are responsible for reviewing and managing comments awaiting approval or flagged as spam.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `rootCategoryId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `moderatorIds` | $ref | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/kbRootCategories/{rootCategoryId}/reviewOwners`

**Get review owners**

This API fetches review owners of a root category in your helpdesk

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `rootCategoryId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/kbRootCategories/{rootCategoryId}/reviewOwners/add`

**Add review owner**

This API adds review owners of a root category in your helpdesk

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `rootCategoryId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `reviewOwnerIds` | $ref | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/kbRootCategories/{rootCategoryId}/translations/{locale}/permalinks/remove`

**Remove a permalink of a root category**

This API removes a permalink of a root category translation

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `locale` | path | **yes** | — |
| `rootCategoryId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `permalink` | string (nullable) | **yes** | The permalink of Solution; maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/kbRootCategories/{rootCategoryId}/translations/{locale}/permalinks/add`

**Add a permalink to a root catgeory**

This API adds a permalink to a root category translation

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `locale` | path | **yes** | — |
| `rootCategoryId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `isOldPermalinkNeeded` | boolean (nullable) | **yes** | The variable that defines if permalink needs to be added to redirect list. By default, it is true |
| `permalink` | string (nullable) | **yes** | The permalink of Solution; maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/kbRootCategories/{rootCategoryId}/categoryTree`

**Get a category tree**

This API fetches the full tree of a root category in your helpdesk

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Include params are publicArticlesCount, allArticlesCount, publishedArticleCount, publishedArticleTemplateCount and portalUrl |
| `rootCategoryId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/kbRootCategories/{rootCategoryId}/moderators/remove`

**Remove moderators**

This API removes moderators from a root category in your helpdesk.<br/><br/>_Note_:<br/>Moderators act as designated agents within the primary department with access to the Moderation Panel. They are responsible for reviewing and managing comments awaiting approval or flagged as spam.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `rootCategoryId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `moderatorIds` | $ref | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

