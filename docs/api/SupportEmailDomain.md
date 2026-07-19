# SupportEmailDomain

Source: [`v1.0/SupportEmailDomain.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/SupportEmailDomain.json) @ `master`

### GET `/api/v1/supportEmailDomain`

**Get SupportEmailAddress SubDomain**

This API fetches the subdomain of the support email address.


### PUT `/api/v1/supportEmailDomain`

**Update SupportEmailAddress SubDomain**

This API updates the subdomain (the "~mycompany~" part) of the support email address.!!1. Only the primary contact of the organization can update the subdomain of the support email address.!2. The new support email address will be support@zylker.com.!3. The updated support email address will be used for fetching emails, henceforth. So make sure that you update the new address in the forwarding configurations of your mailbox.!4. The new support email address is applicable only for the default department.!5. All existing email aliases along with the old support email address will be permanently deleted from your account.<br/>6. Emails forwarded to the old support address will not be fetched in.

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `supportEmailDomain` | string (nullable) | no | maxLength 100 |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

