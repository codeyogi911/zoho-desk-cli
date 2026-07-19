# ArticleTranslation

Source: [`v1.0/ArticleTranslation.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/ArticleTranslation.json) @ `master`

### GET `/api/v1/articles/{id}/translations/{locale}/permalinks`

**Get permalinks of translation**

This API fetches the primary and secondary permalinks of a translation

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `id` | path | **yes** | — |
| `locale` | path | **yes** | Article translation locale |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/articles/{id}/translations/{locale}/dislike`

**Dislike translation**

This API adds a dislike (a negative reaction) to a translation. 

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `id` | path | **yes** | — |
| `locale` | path | **yes** | Article translation locale |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/articles/{id}/translations/{locale}/permalinks/add`

**Update permalink of translation**

This API updates the permalink of a translation and adds the old permalink to the redirection list

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `id` | path | **yes** | — |
| `locale` | path | **yes** | Article translation locale |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `isOldPermalinkNeeded` | boolean (nullable) | no | The variable that defines if permalink needs to be added to redirect list. By default, it is true |
| `permalink` | string (nullable) | **yes** | The permalink of Solution; maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/articles/{articleId}/translations`

**Get translations of an article**

This API fetches the available translations of an article.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `limit` | query | no | The end limit to which the articles containing search string must be fetched. |
| `from` | query | no | Index number starting from which the articles containing the search string must be fetched. |
| `sortBy` | query | no | Key that sorts the articles based on a specific attribute: !@createdTime,@! or !@modifiedTime@! |
| `authorId` | query | no | The articles to be searched based on the ID of the article owner |
| `translationState` | query | no | Key that specifies the state of the translated article: !@OUTDATED@! !@UP-TO-DATE@! |
| `status` | query | no | The articles that need to be searched based on the status. The allowed values are @Draft@, @Review@, @Expired@, @Published@, @Unpublished@ |
| `articleId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/articles/{articleId}/translations`

**Add translation**

This API adds a translated version of an article.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `articleId` | path | **yes** | — |
| _(2 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `seoDescription` | string (nullable) | no | SEO Description of the article; maxLength 100 |
| `permission` | string (nullable) | no | Permission of the article.Values allowed are !@ALL@! !@REGISTEREDUSERS@! !@AGENTS@!; maxLength 100; enum: ALL, REGISTEREDUSERS, AGENTS |
| `title` | string (nullable) | **yes** | The title of the Article; maxLength 500 |
| `seoTitle` | string (nullable) | no | SEO Title of the article; maxLength 100 |
| `seoKeywords` | string (nullable) | no | SEO Keywords of the article; maxLength 100 |
| `locale` | string (nullable) | **yes** | Language code of the article translation ; maxLength 100; enum: en, ja, zh, es, de, fr, tr, ru |
| `authorId` | string\|integer (nullable) | **yes** | ID of the user who created the article |
| `translationState` | string (nullable) | no | Key that specifies the state of the translated article: !@OUTDATED@! !@UP-TO-DATE@!; maxLength 100; enum: OUTDATED, UP-TO-DATE |
| `tags` | array (nullable) | no | — |
| `expiryDate` | string (nullable) | no | Schedule the expiry date of the article. format : (YYYY-MM-DD HH:MM); maxLength 100 |
| `isSEOEnabled` | boolean (nullable) | no | SEO enabled status of the article |
| `answer` | string (nullable) | **yes** | The answer part of the article; maxLength 16777215 |
| `attachmentIds` | array (nullable) | no | — |
| `permalink` | string (nullable) | no | The permalink of the article; maxLength 100 |
| `status` | string (nullable) | **yes** | Status of the article !@Draft@! !@Published@! !@Review@!; maxLength 100; enum: Draft, Published, Review |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/articleTranslations/search`

**Search translations**

This API searches for the provided string from within the translation of articles.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `duration` | query | no | The articles to be searched based on the time since the article is created. The allowed values are @yesterday@, @last_30_days@, @last_7_days |
| `searchString` | query | **yes** | The text that needs to be searched. |
| `isTrashed` | query | no | The articles that are even in the recycle bin should be searched. The allowed values are TRUE, FALSE Note: To search in both locations, you  |
| `limit` | query | no | The end limit to which the articles containing search string must be fetched. |
| `from` | query | no | Index number starting from which the articles containing the search string must be fetched. |
| `permission` | query | no | The articles of the users to be searched based on the provided permissions. For example: If the value is REGISTEREDUSERS, the search will on |
| `tag` | query | no | The articles to be searched based on the tags. |
| `locale` | path | **yes** | Article translation locale |
| `authorId` | query | no | The articles to be searched based on the ID of the article owner |
| `categoryId` | query | no | The articles to be searched based on the category ID |
| `status` | query | no | The articles that need to be searched based on the status. The allowed values are @Draft@, @Review@, @Expired@, @Published@, @Unpublished@ |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/articles/{articleId}/translations/{locale}/attachments/{attachmentId}/content`

**Download article translation attachment**

This API downloads the attachment associated with article translation

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `inline` | query | no | Display content inline |
| `articleId` | path | **yes** | — |
| `attachmentId` | path | **yes** | Article translation attachment id |
| `locale` | path | **yes** | Article translation locale |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/articles/{articleId}/translations/{locale}/moveToTrash`

**Trash an article translation**

This API moves an article translation to trash.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `articleId` | path | **yes** | — |
| `locale` | path | **yes** | Article translation locale |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/articles/{articleId}/translations/{locale}`

**Edit translation**

This API edits an already translated article.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `createVersion` | query | no | Denotes if a new version is needed |
| `articleId` | path | **yes** | — |
| `locale` | path | **yes** | Article translation locale |
| _(2 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `seoDescription` | string (nullable) | no | SEO Description of the article; maxLength 100 |
| `permission` | string (nullable) | no | Permission of the article.Values allowed are !@ALL@! !@REGISTEREDUSERS@! !@AGENTS@!; maxLength 100; enum: ALL, REGISTEREDUSERS, AGENTS |
| `title` | string (nullable) | no | The title of the article; maxLength 500 |
| `seoTitle` | string (nullable) | no | SEO Title of the article; maxLength 100 |
| `seoKeywords` | string (nullable) | no | SEO Keywords of the article; maxLength 100 |
| `authorId` | string\|integer (nullable) | no | ID of the user who created the article |
| `translationState` | string (nullable) | no | Key that specifies the state of the translated article: !@OUTDATED@! !@UP-TO-DATE@!; maxLength 100; enum: OUTDATED, UP-TO-DATE, AUTO-TRANSLATE FAILED |
| `tags` | array (nullable) | no | — |
| `expiryDate` | string (nullable) | no | Schedule the expiry date of the article. format : (YYYY-MM-DD HH:MM); maxLength 100 |
| `isSEOEnabled` | boolean (nullable) | no | SEO enabled status of the article |
| `answer` | string (nullable) | no | The answer part of the article; maxLength 16777215 |
| `attachmentIds` | array (nullable) | no | — |
| `permalink` | string (nullable) | no | The permalink of the article; maxLength 100 |
| `secondaryTitles` | $ref | no | — |
| `status` | string (nullable) | no | Status of the article !@Draft@! !@Published@! !@Review@! !@Unpublished@!; maxLength 100; enum: Draft, Published, Review, Unpublished, Auto-translate Failed |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/articles/{id}/translations/{locale}`

**Get article translation**

This API fetches a specific translation of an article.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `version` | query | no | Version of the article translation |
| `id` | path | **yes** | — |
| `locale` | path | **yes** | Article translation locale |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/articles/{id}/translations/{locale}/like`

**Like translation**

This API adds a like (a positive reaction) to a translation

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `id` | path | **yes** | — |
| `locale` | path | **yes** | Article translation locale |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/articleTranslations/searchByTag`

**Search Tags**

This API searches for the provided string from within the translation of articles.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | The search of the article includes countInfo or availableLocaleTranslations. The allowed values are countInfo or availableLocaleTranslations |
| `isTrashed` | query | no | The articles that are even in the recycle bin should be searched. The allowed values are TRUE, FALSE Note: To search in both locations, you  |
| `limit` | query | no | The end limit to which the articles containing search string must be fetched. |
| `from` | query | no | Index number starting from which the articles containing the search string must be fetched. |
| `permission` | query | no | The articles of the users to be searched based on the provided permissions. For example: If the value is REGISTEREDUSERS, the search will on |
| `tag` | query | no | The articles to be searched based on the tags. |
| `locale` | path | **yes** | Article translation locale |
| `authorId` | query | no | The articles to be searched based on the ID of the article owner |
| `categoryId` | query | no | The articles to be searched based on the category ID |
| `status` | query | no | The articles that need to be searched based on the status. The allowed values are @Draft@, @Review@, @Expired@, @Published@, @Unpublished@ |
| _(1 cross-file ref not inlined)_ | | | |

