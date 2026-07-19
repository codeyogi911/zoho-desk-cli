# Contact

Source: [`v1.0/Contact.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/Contact.json) @ `master`

### GET `/api/v1/products/{productId}/contacts`

**List contacts associated with product**

This API lists the contacts associated with a product.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Key that fetches secondary information related to the contact.Value allowed is @accounts@ |
| `limit` | query | no | Number of contacts to fetch |
| `from` | query | no | Index number, starting from which the contacts must be listed |
| `sortBy` | query | no | Parameter that sorts contacts by one of these attributes: !@firstName,@! !@lastName,@! !@phone,@! !@email,@! !@account,@! !@createdTime,@! ! |
| `isSpam` | query | no | Filters Spam contacts |
| `productId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/contacts/inviteAsEndUser`

**Invite multiple contacts to help center**

This API helps invite multiple contacts as end-users to your help center.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `helpCenterId` | string\|integer (nullable) | **yes** | — |
| `contactIds` | $ref | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### DELETE `/api/v1/contacts/{contactId}/photo`

**Delete contact photo**

This API deletes the display picture of a contact.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `contactId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/contacts/{contactId}/statistics`

**Get contact statistics**

This API fetches the overall statistics of an contact.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `contactId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/contacts/{contactId}/dissociateAccounts`

**Dissociate accounts from contact**

This API dissociates multiple accounts from a particular contact.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `contactId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `ids` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/contacts/moveToTrash`

**Delete Contacts**

This API moves the contacts specified to the Recycle Bin.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `contactIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### PATCH `/api/v1/contacts/{contactId}/accounts/{accountId}/dissociate`

**Dissociate account from contact**

This API dissociates a particular account from a contact.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `accountId` | path | **yes** | — |
| `contactId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/contacts/{contactId}/helpCenters`

**Get status of contact in help centers**

This API fetches a particular contact's activation status in all the help centers they are part of.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `contactId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/contacts/{contactId}/history`

**Get contact history**

This API fetches the ticket history of a contact.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `agentId` | query | no |  Key that filters ticket activities performed by a particular agent |
| `departmentId` | query | no |  ID of the department from which the history details must be fetched |
| `limit` | query | no | Number of contacts to fetch |
| `from` | query | no | Index number, starting from which the contacts must be listed |
| `contactId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/contacts`

**List Contacts**

This API lists a particular number of contacts, based on the limit specified. 

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | — |
| `viewId` | query | no | — |
| `limit` | query | no | Number of contacts to fetch |
| `from` | query | no | Index number, starting from which the contacts must be listed |
| `sortBy` | query | no | — |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/contacts`

**Create Contact**

This API creates a contact in your help desk portal.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `zip` | string\|integer (nullable) | no | Zip code |
| `country` | string (nullable) | no | Contact's country of residence; maxLength 30 |
| `twitter` | string (nullable) | no | Twitter ID of the contact; maxLength 100 |
| `cf` | object (nullable) | no | — |
| `city` | string (nullable) | no | Contact's city of residence; maxLength 30 |
| `customFields` | object (nullable) | no | — |
| `street` | string (nullable) | no | Contact's address; maxLength 250 |
| `facebook` | string (nullable) | no | Facebook ID of the contact; maxLength 100 |
| `mobile` | string (nullable) | no | Mobile number of the contact; maxLength 50 |
| `description` | string (nullable) | no | Contact description; maxLength 65535 |
| `state` | string (nullable) | no | Contact's state of residence; maxLength 30 |
| `title` | string (nullable) | no | Contact title; maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/contacts/updateMany`

**Update many contacts**

This API updates multiple contacts at once.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `isCustomField` | boolean (nullable) | no | — |
| `fieldName` | string (nullable) | **yes** | maxLength 100 |
| `ids` | $ref | **yes** | — |
| `fieldValue` | string (nullable) | no | maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/contacts/count`

**Get contacts count**

This API displays the count for the number of contacts in a custom view

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `viewId` | query | **yes** | — |
| `startsWith` | query | no | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/contacts/contactsByIds`

**List Contacts By Ids**

This API lists details of specific contacts, based on the IDs passed in the request.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `ids` | query | **yes** | List of Contact Ids (separated by comma) which must be fetched. The maximum number of IDs allowed is 20. |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/contacts/{contactId}`

**Get Contact**

This API fetches a single contact from your help desk portal.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `include` | query | no | Allowed values are : @accounts@ , @owner@ |
| `contactId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/contacts/{contactId}`

**Update Contact**

This API updates details of an existing contact.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `contactId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `zip` | string\|integer (nullable) | no | Zip code |
| `country` | string (nullable) | no | Contact's country of residence; maxLength 30 |
| `twitter` | string (nullable) | no | Twitter ID of the contact; maxLength 100 |
| `cf` | object (nullable) | no | — |
| `city` | string (nullable) | no | Contact's city of residence; maxLength 30 |
| `customFields` | object (nullable) | no | — |
| `street` | string (nullable) | no | Contact's address; maxLength 250 |
| `facebook` | string (nullable) | no | Facebook ID of the contact; maxLength 100 |
| `mobile` | string (nullable) | no | Mobile number of the contact; maxLength 50 |
| `description` | string (nullable) | no | Contact description; maxLength 65535 |
| `state` | string (nullable) | no | Contact's state of residence; maxLength 30 |
| `title` | string (nullable) | no | Contact title; maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/contacts/{contactId}/merge`

**Merge Contacts**

This API merges two or more contacts <br/></br/>_Note:_<br/>Though portal users (users who signed up via the help center) are saved as contacts in the help desk, their records cannot be merged with other records/contacts.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `contactId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `ids` | $ref | **yes** | — |
| `source` | $ref | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/contacts/{contactId}/approveEndUserInvite`

**Approve contact for help center**

This API helps approve a particular contact as an end-user to your help center.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `contactId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `helpCenterIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/contacts/{contactId}/rejectEndUserInvite`

**Reject contact for help center**

This API helps reject a particular contact from being added as an end-user to your help center.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `contactId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `helpCenterIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/contacts/{contactId}/associateAccounts`

**Associate accounts with contact**

This API associates multiple accounts with a particular contact.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `contactId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `data` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/contacts/{contactId}/associateProducts`

**Associate products with a contact**

This API associates products with a contact. Only a maximum of 10 products can be associated with a contact through a single API request.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `contactId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `departmentId` | string\|integer (nullable) | no | — |
| `ids` | array (nullable) | **yes** | — |
| `associate` | boolean (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/contacts/markSpam`

**Mark contact as spam**

This API marks contacts as spam.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `ids` | array | **yes** | ID(s) of the contact(s) that must be marked or unmarked as spam |
| `isSpam` | boolean | **yes** | Key that marks or unmarks a single contact or multiple contacts as spam |
| `handleExistingTickets` | boolean | no | Key that marks or unmarks tickets from the contact(s) as spam |


### POST `/api/v1/contacts/deleteSpam`

**Delete spam contacts**

This API deletes the given spam contacts

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `contactIds` | array (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### POST `/api/v1/contacts/{contactId}/inviteAsEndUser`

**Invite contact to help center**

This API helps invite a particular contact as an end-user to your help center.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `contactId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `helpCenterId` | string\|integer (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/accounts/{accountId}/contacts`

**List Associated contacts**

This API lists the contacts associated with an account

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `limit` | query | no | Number of contacts to fetch |
| `from` | query | no | Index number, starting from which the contacts must be listed |
| `sortBy` | query | no | Parameter that sorts contacts by one of these attributes: !@firstName,@! !@lastName,@! !@fullName,@! !@phone,@! !@email,@! !@createdTime,@!  |
| `isSpam` | query | no | Filters Spam contacts |
| `accountId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

