---
type: business-rule
applies-to: ["*"]
source: docs
confidence: high
extracted: 2026-04-28
---

# orgId header

Every Zoho Desk endpoint EXCEPT `/organizations` requires the `orgId` header. The CLI auto-injects it from `ZOHO_DESK_ORG_ID` on every request — no need to pass it as a flag.

## Discovering the org id

The `/organizations` endpoint is the only one that DOESN'T need the header. So bootstrap with:

```
zoho-desk-cli organizations list --json | jq '.data[].id'
```

Then export that id:

```
export ZOHO_DESK_ORG_ID=<that-value>
```

## Why both header and OAuth carry org context

Zoho's docs note that "OAuth tokens carry organization context too, so the header is technically redundant for org-scoped tokens." In practice, omitting the header on a token bound to a single org sometimes works and sometimes doesn't, depending on the endpoint. **Always send the header** — it's belt-and-suspenders, the CLI does this for you, and it's free.

If you see `validation_error` with a message like `orgId is mandatory`, the CLI's auto-injection didn't fire — check that `ZOHO_DESK_ORG_ID` is exported.
