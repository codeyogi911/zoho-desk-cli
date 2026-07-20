---
type: gotcha
applies-to: ["ticket-tags.list", "ticket-tags.associate", "ticket-tags.list-organization-tags"]
source: runtime
confidence: high
extracted: 2026-07-19
corrected: 2026-07-20
---

# Tag reads return `{"tags":[…]}`, NOT `{"data":[…]}`

**This file previously claimed that `associate` only links pre-existing organization tags,
and that an empty vocabulary makes tagging a silent no-op. That was wrong** — both the
claim and the "empty vocabulary" observation behind it. The filename is kept because the
wrong version was cited from `commands/ticket-tags.mjs` and from a downstream org repo.
The correct rule follows.

## The actual response shapes

| Call | Response envelope |
|---|---|
| `GET /tickets/{id}/tags` | **`{"tags":[…]}`** |
| `POST /tickets/{id}/associateTag` | `{"tags":[…]}` — echoes what was attached |
| `GET /organizationTags?departmentId=…` | `{"data":[…]}` |

Ticket-level tag endpoints use `tags`. The organization-level listing uses `data`. Mixing
them up is the whole trap: reading `.data[]` off a `GET /tickets/{id}/tags` response
yields `[]` for **every** ticket, including tickets that plainly carry tags.

```
$ zoho-desk-cli ticket-tags list --id 235098000001892037 --json
{ "tags": [ { "name": "product-hibrew-h10a", ... }, ... ] }     # populated

# a verifier doing json.get("data", []) on that  →  []  →  "tags did not apply"
```

## `associate` creates tags as well as linking them

A tag name not yet in the department vocabulary is **created** by `associateTag` and
attached. It is not a no-op. Confirmed 2026-07-20: tag ids created during a 2026-07-19
automated run (`intent-reassembly-help`, `product-mhw-blade-r3-black`, `channel-phone`,
`sentiment-neu`) were all first seen on that run's own `associate` calls.

Consequences for callers: open-ended tag families (`intent-*`, `product-*`, `dup-of-*`)
work with no Desk Admin pre-seeding. But a typo becomes a permanent vocabulary entry, so
validate names before sending.

`list-organization-tags` still requires `--departmentId` (omitting it returns 422
`UNPROCESSABLE_ENTITY`) — that part of the original file was correct.

## How this survived four runs

A downstream automation reported "the connector cannot write tags" across three daily runs
and nearly a fourth. The writes were succeeding every time. The verification read used the
wrong envelope key, returned an empty list, and that empty list was explained by an
invented India-DC semantic — which was then written up *here* as fact, giving every later
run a citable reason to stop investigating. Each run re-ran the same broken check, got the
same empty answer, and read it as independent confirmation.

**HTTP 200 plus an empty array from the wrong key is indistinguishable from a real empty
result.** That is what makes this class of bug durable, and why a runtime-sourced
`knowledge/` entry needs a positive control before it earns `confidence: high`.

## What to do

- Read `tags` (not `data`) from ticket-level tag responses.
- Assert the envelope shape before indexing — an unexpected key should raise, never
  degrade to `[]`.
- Keep one known-tagged ticket as a control fixture. A verification path that has never
  returned a positive result has not been tested.
- Still re-read after writing. That advice was always right. It was the reader that was
  broken, not the principle.

## Related

- `india-dc-tag-endpoints.md` — why `associate`/`dissociate` exist instead of the
  documented `/tickets/{id}/tags` for writes.
