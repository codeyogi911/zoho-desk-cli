# Article

Source: [`v1.0/Article.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/Article.json) @ `master`

### GET `/api/v1/articles`

**List articles**

This API fetches a specific number of articles from your knowledge base, based on the limit defined.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `permission` | query | no | Permission of the article.Values allowed are <br>ALL</br><br>REGISTEREDUSERS</br><br>AGENTS |
| `authorId` | query | no | ID of article owner |
| `limit` | query | no | Number of tags to fetch |
| `from` | query | no | Index number starting from which the tags must be fetched |
| `sortBy` | query | no | Key that sorts the articles based on a specific attribute: !@createdTime,@! or !@modifiedTime@! or !@likeCount@! or !@viewCount@! or !@feedb |
| `modifiedTimeRange` | query | no | Key that filters articles modified within a specific date and time range. Enter the dates in the ISO date format of 'yyyy-MM-ddThh:mm:ss.SSS |
| `expiryTimeRange` | query | no | Key that filters articles which will expire within a specific date and time range. Enter the dates in the ISO date format of 'yyyy-MM-ddThh: |
| `categoryId` | query | no | ID of the category to which the article belongs |
| `status` | query | no | Publishing status of the article. Values allowed are Draft, Published, Review, Expired, Unpublished |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/articles`

**Create an article**

This API creates an article in your helpdesk.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `templateId` | header | no | ID of the template mapped with the article |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `seoDescription` | string (nullable) | no | SEO description of article; maxLength 100 |
| `permission` | string (nullable) | no | Permission of the article.Values allowed are !@ALL@! !@REGISTEREDUSERS@! !@AGENTS@!; maxLength 100; enum: ALL, REGISTEREDUSERS, AGENTS |
| `title` | string (nullable) | **yes** | The title of article; maxLength 500 |
| `authorId` | string\|integer (nullable) | no | The owner of the article |
| `seoTitle` | string (nullable) | no | SEO title of the article; maxLength 100 |
| `seoKeywords` | string (nullable) | no | SEO keywords of the article; maxLength 100 |
| `tags` | array (nullable) | no | — |
| `expiryDate` | string (nullable) | no | Schedule the expiry date of the article. format : (YYYY-MM-DD HH:MM); maxLength 100 |
| `isSEOEnabled` | boolean (nullable) | no | SEO enabled status of an article |
| `isTemplate` | boolean | no | Is it a template |
| `answer` | string (nullable) | **yes** | The answer part of article; maxLength 16777215 |
| `attachmentIds` | array (nullable) | no | — |
| `permalink` | string (nullable) | no | The permalink of article; maxLength 100 |
| `categoryId` | string\|integer (nullable) | **yes** | The Category |
| `status` | string (nullable) | **yes** | Status of the article !@Draft@! !@Published@! !@Review@! ; maxLength 100; enum: Draft, Published, Review |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/articles/{id}`

**Get article**

This API fetches an article from your knowledge base.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `version` | query | no | Version number of the article |
| `id` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/articles/{id}`

**Update an article**

This API updates an existing article.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `id` | path | **yes** | — |
| `templateId` | header | no | ID of the template mapped with the article |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `seoDescription` | string (nullable) | no | SEO Description of the article; maxLength 100 |
| `permission` | string (nullable) | no | Permission of the article.Values allowed are !@ALL@! !@REGISTEREDUSERS@! !@AGENTS@!; maxLength 100; enum: ALL, REGISTEREDUSERS, AGENTS |
| `title` | string (nullable) | no | The title of Article; maxLength 500 |
| `authorId` | string\|integer (nullable) | no | The owner of the article |
| `seoTitle` | string (nullable) | no | SEO Title of article; maxLength 100 |
| `seoKeywords` | string (nullable) | no | SEO Keywords of the article; maxLength 100 |
| `tags` | array (nullable) | no | — |
| `expiryDate` | string (nullable) | no | Schedule the expiry date of the article. format : (YYYY-MM-DD HH:MM); maxLength 100 |
| `isSEOEnabled` | boolean (nullable) | no | SEO enabled status of the article |
| `answer` | string (nullable) | no | The answer part of the article; maxLength 16777215 |
| `permalink` | string (nullable) | no | The permalink of the article; maxLength 500 |
| `categoryId` | string\|integer (nullable) | no | The Category |
| `status` | string (nullable) | no | Status of the article !@Draft@! !@Published@! !@Review@! !@Unpublished@!; maxLength 100; enum: Draft, Published, Review, Unpublished |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/articles/checkPermalinkAvailability`

**Validate permalink**

This API validates if a permalink is available for a help article.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `permalink` | string (nullable) | **yes** | The permalink of Solution; maxLength 100 |
| `locale` | string (nullable) | **yes** | Language; maxLength 100; enum: en, ja, zh, es, de, fr, tr, ru |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/articles/count`

**Get article count**

This API returns the number of articles published in the knowledge base of your help desk portal.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `permission` | query | no | Permission of the article.Values allowed are <br>ALL</br><br>REGISTEREDUSERS</br><br>AGENTS |
| `authorId` | query | no | ID of article owner |
| `categoryId` | query | no | ID of the category to which the article belongs |
| `status` | query | no | Publishing status of the article. Values allowed are Draft, Published, Review, Expired, Unpublished |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/articles/preview`

**Preview article**

This API shows a preview of help articles, through which you can check the content for formatting, alignment, and grammar/spelling errors and get the look and feel of the help article even before publishing it.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `answer` | string (nullable) | **yes** | The answer part of article; maxLength 16777215 |
| `title` | string (nullable) | **yes** | The title of article; maxLength 500 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/articles/moveToTrash`

**Move articles to trash**

This API moves articles to the Recycle Bin

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `ids` | $ref | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/tickets/{ticketId}/articleSuggestion`

**Suggest relevant articles for ticket**

This API suggests help articles that could be relevant to resolving a ticket.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `departmentId` | query | no | ID of the department to which the help article belongs. If you want to include help articles from all departments, pass 0 as the value of th |
| `limit` | query | no | Number of tags to fetch |
| `from` | query | no | Index number starting from which the tags must be fetched |
| `ticketId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

