---
type: gotcha
applies-to: ["ticket-threads.create-draft", "ticket-threads.update-draft", "ticket-threads.create-reply"]
source: official-oas
confidence: high
extracted: 2026-07-19
---

# `to` / `cc` / `bcc` are comma-separated STRINGS, not arrays

Official source: `zoho/zohodesk-oas`, `v1.0/Thread.json` →
`components.schemas.emailThreadSendReply`:

```json
"to": { "type": ["string","null"],
        "maxLength": 13000,
        "pattern": "(^((.*?)((<)*?[a-zA-Z0-9]([\\w\\-.+]*)@...((,|;)\\s*)?))+|^$)" }
```

The pattern itself encodes the separator (`,` or `;`), so multiple recipients go in **one
string**: `"a@x.com, b@y.com"`. Sending a JSON array instead produces a 422 that names the
field but not the reason:

```
{"errorCode":"INVALID_DATA","errors":[{"fieldName":"/to","errorType":"invalid",
  "errorMessage":"The value passed for field '/to' does not match the allowed values."}]}
```

"does not match the allowed values" reads like a rejected *value*, which is misleading —
it is a rejected *type*.

Until 2026-07-19 `buildPayload` split these flags into arrays, so **any `create-draft` /
create-reply call passing `--to` failed**. The first diagnosis of this was wrong: the
observed error was read as an undocumented server-side allowlist, and the workaround
recorded was "omit `--to`" (which does work — Desk resolves the recipient from the ticket
contact at send time, and that remains fine when you have no reason to set it). Checking
the spec instead of the response shape gave the actual cause. Fixed by joining with `,`.

`emailThreadSendReply` also sets `additionalProperties: false` and does **not** list
`cc`/`bcc`, even though live threads carry those fields. They are kept as flags here and
sent as strings; if you hit a 422 naming `/cc`, that is the likely reason and the spec —
not this CLI — is the thing to re-check.
