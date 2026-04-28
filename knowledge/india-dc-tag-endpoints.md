---
type: gotcha
applies-to: ["ticket-tags.associate", "ticket-tags.dissociate"]
source: runtime
confidence: high
extracted: 2026-04-28
---

# India DC: tag endpoints

The Zoho Desk API docs show `POST /tickets/{id}/tags` and `DELETE /tickets/{id}/tags/{tagId}` for tagging, but on the **India DC** (`desk.zoho.in`) those endpoints return **HTTP 405 Method Not Allowed**.

## Use these instead

The undocumented (but functional) endpoints are:

| Action | Path | Body |
|---|---|---|
| Add tags | `POST /tickets/{id}/associateTag` | `{"tags":["Refund","B2B"]}` |
| Remove tags | `POST /tickets/{id}/dissociateTag` | `{"tags":["Refund"]}` |

Both expose tag NAMES, not ids. The CLI surfaces them as `ticket-tags associate` / `ticket-tags dissociate`:

```
zoho-desk-cli ticket-tags associate --id 123456789 --tags "Refund,B2B"
zoho-desk-cli ticket-tags dissociate --id 123456789 --tags "Refund"
```

## Why this happened

Zoho Desk's per-region DC has subtly different routing. The `/tags` endpoint family was the documented surface but India DC routes those paths differently (probably because `/tickets/{id}/tags` is also used by some legacy ticket-update flow). The `/associateTag` / `/dissociateTag` endpoints work consistently across DCs and are what the Zoho web UI calls under the hood.

If you're on a non-India DC and the documented `/tags` endpoint works for you, prefer it. But the CLI defaults to the safe path because the use case here is India.
