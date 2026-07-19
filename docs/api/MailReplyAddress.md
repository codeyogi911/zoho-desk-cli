# MailReplyAddress

Source: [`v1.0/MailReplyAddress.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/MailReplyAddress.json) @ `master`

### POST `/api/v1/mailReplyAddress/{mailReplyAddressId}/sendVerification`

**Send Verification Mail**

This API sends a verification link to the MailReplyAddress configured in your help desk portal.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `mailReplyAddressId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/mailReplyAddress`

**List MailReplyAddresses**

This API lists the mailReplyAddresses configured in your help desk portal.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `departmentId` | query | **yes** | ID of the Department from which the addresses need to be queried. |
| `limit` | query | no | Number of mail addresses to fetch |
| `from` | query | no | Index number, starting from which the mail addresses must be fetched |
| `isActive` | query | no | Key that returns if the mailReplyAddress is active or not |
| _(1 cross-file ref not inlined)_ | | | |

