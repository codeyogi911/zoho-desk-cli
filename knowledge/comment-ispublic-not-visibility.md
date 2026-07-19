---
type: gotcha
applies-to: ["ticket-comments.create", "ticket-comments.update"]
source: official-oas
confidence: high
extracted: 2026-07-19
---

# Comment visibility is `isPublic` (boolean), not `visibility` (string)

The comment body field controlling private-vs-public is **`isPublic`**, a JSON boolean.
There is no `visibility` field.

Official source: `zoho/zohodesk-oas`, `v1.0/TicketComment.json` →
`components.requestBodies.addCommentInput`:

```json
{ "type": ["null","object"],
  "additionalProperties": false,
  "properties": {
    "isPublic":      { "type": ["boolean","null"] },
    "attachmentIds": { "type": ["null","array"] },
    "contentType":   { "type": ["string","null"] },
    "content":       { "type": ["string","null"] } } }
```

`additionalProperties: false` is the important part: **any unknown key is rejected
outright**, so sending `visibility` does not degrade gracefully — the whole request 422s:

```
{"errorCode":"UNPROCESSABLE_ENTITY","message":"An extra parameter 'visibility' is found"}
```

## Two traps

1. **It must be a real boolean.** `"isPublic": "false"` (a string) is not the same as
   `false`. The CLI coerces `--isPublic true|false` in `buildPayload` — follow the same
   pattern as `tickets.isSpam` and `ticket-time-entries.billable` if you add similar
   flags.
2. **Default is private-ish, but be explicit.** Pass `--isPublic false` when you mean an
   internal note; do not rely on the default.

## History

Until 2026-07-19 the CLI exposed `--visibility public|internal` and passed it straight
through, so **every `ticket-comments create` using that flag failed with a 422** — the
flag could never have worked. An agent run hit this while trying to post private
packaging notes and had to fall back to `--body` raw JSON. Fixed by replacing the flag
with `--isPublic`, with regression tests asserting boolean coercion.
