---
type: gotcha
applies-to: ["tickets.create", "tickets.update"]
source: live-observation
confidence: high
extracted: 2026-07-22
---

# Ticket custom fields go under `cf`, not `customFields`

Every other resource in the OAS that carries custom fields documents them under
`customFields` (see `docs/api/Account.md`, `Contact.md`, `Task.md`, `Call.md`,
`Contract.md`, `Event.md`, `Product.md`, `TicketTimeEntry.md` — all list a
`customFields` object property). Ticket is the exception: the live PATCH/POST
response envelope for `/tickets` nests custom fields under a top-level `cf` key
(`GET /tickets/:id` also returns `cf: {...}` alongside a parallel, differently-keyed
`customFields: {...}` block using the field *labels* rather than the `cf_*` API
names — don't confuse the two).

**Silent failure mode, not an error.** Sending `{"customFields": {"cf_ai_intent": "x"}}`
on `PATCH /tickets/:id` returns HTTP 200 with the *unchanged* prior values — no
`422`, no field-name complaint, nothing to signal the key was wrong. The response
looks exactly like a successful no-op update. This was caught on 2026-07-22 only
because the write was independently re-read with a fresh `GET` rather than trusted
from the PATCH response's own echo — the same shape of bug the consuming org's
`fab` repo names in its `lessons/2026-07-20-verify-the-verifier.md`: a well-formed
200 is not proof of a write.

**Fix applied 2026-07-22:** `tickets create` / `tickets update` now accept a `--cf`
flag (JSON object string), parsed and placed under the correct top-level `cf` key,
so an operator no longer has to know this quirk to use `--body` correctly. Example:

```
zoho-desk-cli tickets update --id 235098000002980066 \
  --cf '{"cf_ai_intent":"refund-confirmation","cf_external_id":"triage-2026-07-22:350"}'
```

`--body` (raw JSON override) still works exactly as before and still requires the
caller to know the `cf` key — `--cf` is the safer path for the common case of only
touching custom fields.

## Also noted while investigating this

`docs/api/Ticket.md`'s generated request-body table for `PATCH /api/v1/tickets/{ticketId}`
lists only four fields (`contactId`, `resolution`, `sharedDepartments`, `uploads`)
and its Parameters section flags `_(1 cross-file ref not inlined)_` — the OAS spec's
real request body is a `$ref` the doc generator didn't expand. Live testing
confirms `dueDate`, `subject`, `priority`, `category`, `channel`, and `cf` are all
genuinely writable via this endpoint (used successfully in the 2026-07-22 support
triage run) despite not appearing in the generated table. **Do not conclude a field
is unwritable on `PATCH /tickets/:id` from this table alone** — it undersells the
real surface. Fixing the generator to expand cross-file refs is tracked as a
follow-up, not done in this pass (out of scope for the fix that prompted this file).
