# SharingRule

Source: [`v1.0/SharingRule.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/SharingRule.json) @ `master`

### GET `/api/v1/dataSharingRules`

**Get data sharing rules**

This API fetches the different data sharing rules configured in your help desk portal.


### PATCH `/api/v1/dataSharingRules`

**Update data sharing rules**

This API updates the data sharing rules configured in your help desk portal.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `tickets` | string (nullable) | no | maxLength 100; enum: public, private, public read only |
| `calls` | string (nullable) | no | maxLength 100; enum: public, private, public read only |
| `accounts` | string (nullable) | no | maxLength 100; enum: public, private, public read only |
| `contracts` | string (nullable) | no | maxLength 100; enum: public, private, public read only |
| `contacts` | string (nullable) | no | maxLength 100; enum: public, private, public read only |
| `tasks` | string (nullable) | no | maxLength 100; enum: public, private, public read only |
| `events` | string (nullable) | no | maxLength 100; enum: public, private, public read only |
| `products` | string (nullable) | no | maxLength 100; enum: public, private, public read only |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

