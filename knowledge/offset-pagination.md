---
type: pattern
applies-to: ["*.list"]
source: docs
confidence: high
extracted: 2026-04-28
---

# Offset pagination

Zoho Desk list endpoints paginate with two query parameters:

| Param | Default | Max |
|---|---|---|
| `from` | 0 | — |
| `limit` | 50 | 100 |

The response shape is `{ data: [...] }`. There is no envelope with a `nextPageToken` or `hasMore` flag — you stop when the returned array is empty (or shorter than `limit` for safety).

## CLI usage

Manual paging:

```
zoho-desk-cli tickets list --from 0 --limit 50
zoho-desk-cli tickets list --from 50 --limit 50
zoho-desk-cli tickets list --from 100 --limit 50
```

Auto-pagination (the CLI walks until a short page is returned):

```
zoho-desk-cli tickets list --all --json | jq 'length'
```

When `--all` is passed, the CLI defaults `limit` to 100 if you don't pass one explicitly.

## Don't request limit > 100

Zoho silently caps `limit` at 100. Asking for 500 returns 100 with no warning, and the next-page logic still works — but it's better to be explicit.

## Combining filters with pagination

Filters and pagination interact normally — the CLI passes both query params:

```
zoho-desk-cli tickets list --status Open --departmentId 12345 --all --json
```
