---
name: zoho-desk-cli-auth
description: Manage authentication for the Zoho Desk REST API v1 via zoho-desk-cli — OAuth-refresh credential generation (Self Client at api-console.zoho.com), DC routing, orgId discovery, login persistence, and 401/403 troubleshooting.
allowed-tools:
  - Bash
  - Read
---

# zoho-desk-cli-auth

Manage credentials for `zoho-desk-cli`. The Zoho Desk API uses **OAuth-refresh** with the `Zoho-oauthtoken <token>` wire prefix (not `Bearer`).

## Where the token lives

`zoho-desk-cli` resolves auth in this order (top wins):

1. `ZOHO_DESK_API_KEY` — pre-minted access token (rare; bypasses refresh entirely).
2. `ZOHO_DESK_REFRESH_TOKEN` + `ZOHO_DESK_CLIENT_ID` + `ZOHO_DESK_CLIENT_SECRET` from env → mint via the regional accounts host (`accounts.zoho.<DC>/oauth/v2/token`).
3. Cached access token at `~/.config/zoho-desk-cli/credentials.json`, only when its `refreshTokenHash` matches the current source.
4. Stored OAuth creds (from `zoho-desk-cli login --refresh-token …`) → mint.
5. Legacy stored static `token` (from `zoho-desk-cli login --token …`).
6. Fail with `auth_missing`.

If neither env nor stored creds are set, every command fails with `auth_missing`.

## Generate the OAuth triplet

1. Go to [api-console.zoho.com](https://api-console.zoho.com), choose the right DC, register a **Self Client**.
2. Copy `client_id` and `client_secret`.
3. Generate a refresh token with scopes:

```
Desk.tickets.ALL Desk.contacts.ALL Desk.basic.ALL Desk.search.READ Desk.settings.ALL Desk.articles.ALL
```

Add `Desk.tasks.ALL` / `Desk.events.ALL` if you'll touch those modules.

4. Set the env vars:

```
export ZOHO_DESK_CLIENT_ID=<client-id>
export ZOHO_DESK_CLIENT_SECRET=<client-secret>
export ZOHO_DESK_REFRESH_TOKEN=<refresh-token>
export ZOHO_DESK_DC=in            # or com / eu / com.au / jp / ca / com.cn / sa
```

5. Discover your `orgId`:

```
zoho-desk-cli organizations list --json | jq '.data[].id'
export ZOHO_DESK_ORG_ID=<that-value>
```

The CLI auto-injects `orgId` as a header on every request except `/organizations`.

## Login (persistent config)

OAuth-refresh:

```
zoho-desk-cli login --refresh-token <r> --client-id <id> --client-secret <s>
```

Static (pre-minted) token:

```
zoho-desk-cli login --token <access-token>
```

Status:

```
zoho-desk-cli login --status --json
```

Reports `{ scheme, envVar, fromEnv, fromEnvOAuth, fromConfigOAuth, fromConfig, hasCachedAccess, cachedExpiresAt, dc, orgId, authenticated }`.

## NO_CACHE

Set `ZOHO_DESK_NO_CACHE=1` to skip writing `credentials.json` after a refresh. Required for ephemeral CI runs and account-switching flows.

## Errors and remediation

| Code | HTTP | Likely cause | Action |
|---|---|---|---|
| `auth_missing` | — | No env vars, no stored creds, OR refresh failed (e.g. revoked token) | Set the OAuth triplet; or re-run `login`. The error message includes the upstream reason when refresh failed |
| `auth_invalid` | 401 | Access token rejected — usually expired or wrong DC | Confirm `ZOHO_DESK_DC` matches the org's region; mint a new refresh token if needed |
| `forbidden` | 403 | Token valid but lacks the scope | Regenerate the refresh token with the additional scope from the Self Client |

The CLI does not retry auth errors. If `auth_invalid` is intermittent, the cached access token has likely expired and a re-mint is needed — clear the cache (`rm ~/.config/zoho-desk-cli/credentials.json`) and re-run.

## Anti-patterns

- ❌ Don't paste tokens into source files. The validation gate scans for them.
- ❌ Don't share `~/.config/zoho-desk-cli/credentials.json` between machines — re-run `login` per machine.
- ❌ Don't mix DCs — a refresh token from `accounts.zoho.in` will not mint against `accounts.zoho.com`.
