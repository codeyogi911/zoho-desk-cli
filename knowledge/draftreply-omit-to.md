---
type: gotcha
applies-to: ["ticket-threads.create-draft"]
source: runtime
confidence: medium
extracted: 2026-07-19
---

# draftReply: omit `--to`

`to` is a legitimate field on the draft/reply body — the official OAS
(`zoho/zohodesk-oas`, `v1.0/Thread.json` → `emailThreadSendReply`) defines it with an
email-matching pattern. In practice, passing it to **`draftReply`** is rejected:

```
$ zoho-desk-cli ticket-threads create-draft --ticketId 235098000003509037 \
    --channel EMAIL --contentType html \
    --fromEmailAddress support@fixcoffee.in \
    --to sura.soumya@gmail.com --content "<div>…</div>"

{"type":"error","code":"validation_error","errorCode":"INVALID_DATA",
 "errors":[{"fieldName":"/to","errorType":"invalid",
            "errorMessage":"The value passed for field '/to' does not match the allowed values."}]}
```

The same call **succeeds with `--to` omitted**, and Desk resolves the recipient from the
ticket's contact when the draft is sent:

```
$ zoho-desk-cli ticket-threads create-draft --ticketId 235098000003509037 \
    --channel EMAIL --contentType html \
    --fromEmailAddress support@fixcoffee.in --content "<div>…</div>"
→ 200, status "DRAFT", "to": "", fromEmailAddress "\"Support\"<support@fixcoffee.in>"
```

Note the address used above **was** the ticket's own contact email, so this is not a
matter of picking the right recipient. The error says "allowed values", not "invalid
format", which suggests Desk validates `to` against a server-side set on this endpoint
rather than against the documented pattern. The exact rule has not been pinned down —
hence `confidence: medium`. What is reliable: **omit `to` when creating a draft.**

`fromEmailAddress` is still required and must be a verified support address.

Not verified for `create-reply` (`sendReply`), which was deliberately not exercised —
it sends to the customer immediately.
