# CommunityPreferences

Source: [`v1.0/CommunityPreferences.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/CommunityPreferences.json) @ `master`

### GET `/api/v1/communityPreferences`

**Get community preferences**

This API fetches the settings defined for the user community in your help desk portal.


### POST `/api/v1/communityPreferences`

**Set community preferences**

This API helps define the settings for the user community in your help desk portal.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `landingPage` | string (nullable) | **yes** | Key that determines the content to display on the home page of the user community. Values allowed are: @ALLCATEGORIES@ (all community categories are displayed),; maxLength 100; enum: ALLCATEGORY, RECENTPOST |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/communityModeration/counts`

**Get moderation stats**

This API fetches statistics related to topic/comment moderation in the user community.

