---
type: business-rule
applies-to: ["*"]
source: docs
confidence: high
extracted: 2026-04-28
---

# OAuth refresh + DC routing

Zoho Desk authenticates with `Authorization: Zoho-oauthtoken <access_token>` (NOT `Bearer`). Access tokens are short-lived (1 hour by default); the long-lived refresh token + client id/secret mint a new one each cycle.

## Datacenter (DC) routing

Both the OAuth host and the API host vary by region. Set `ZOHO_DESK_DC` to one of `com | eu | in | com.au | jp | ca | com.cn | sa`. The CLI selects:

| DC | Accounts host | API host |
|---|---|---|
| com | accounts.zoho.com | desk.zoho.com |
| eu | accounts.zoho.eu | desk.zoho.eu |
| in | accounts.zoho.in | desk.zoho.in |
| com.au | accounts.zoho.com.au | desk.zoho.com.au |
| jp | accounts.zoho.jp | desk.zoho.jp |
| ca | accounts.zohocloud.ca | desk.zohocloud.ca |
| com.cn | accounts.zoho.com.cn | desk.zoho.com.cn |
| sa | accounts.zoho.sa | desk.zoho.sa |

A refresh token from `accounts.zoho.in` will NOT mint against `accounts.zoho.com`. If you migrate DCs, regenerate the OAuth triplet from the new region's api-console.

## Scopes

Refresh tokens are scope-locked at generation time. Common useful scopes:

```
Desk.tickets.ALL Desk.contacts.ALL Desk.basic.ALL Desk.search.READ
Desk.settings.ALL Desk.articles.ALL Desk.tasks.ALL Desk.events.ALL
```

If you get `forbidden` on a request, check the scope first. The fix is regenerating the refresh token with the additional scope — there's no way to add a scope to an existing token.

## Cache invalidation

The CLI caches the access token at `~/.config/zoho-desk-cli/credentials.json` keyed by a hash of the source refresh token. If the env's refresh token rotates (account switch), the hash changes and the cache is invalidated automatically. Set `ZOHO_DESK_NO_CACHE=1` to disable persistence entirely.
