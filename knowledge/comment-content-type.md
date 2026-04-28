---
type: gotcha
applies-to: ["ticket-comments.create", "ticket-comments.update"]
source: runtime
confidence: high
extracted: 2026-04-28
---

# Comment contentType: default is HTML

When you POST to `/tickets/{id}/comments` without `contentType`, Zoho Desk defaults to **`html`**. That means a comment with embedded `\n` newlines will render as a single visible blob in the Desk UI, with all line breaks collapsed.

## Use plainText for multi-line notes

```
zoho-desk-cli ticket-comments create --ticketId 123456789 \
  --content "Line 1\nLine 2\nLine 3" \
  --contentType plainText \
  --visibility internal
```

This renders correctly in the UI, with each line on its own row.

## When HTML is right

If you want bold, links, lists, or paragraph spacing, use the default `html` contentType and pass actual HTML:

```
--contentType html \
--content "<p>Spoke to courier — package was <strong>delivered</strong> yesterday.</p><ul><li>Tracking: ABC123</li></ul>"
```

## visibility public vs internal

- `public` — visible to the customer in the help center.
- `internal` — agent-only. Use this for handoff notes, debug info, etc.

## Source

Surfaced during the Fix Coffee `package-ticket` skill build — internal handoff comments were rendering as walls of text. Adding `contentType=plainText` fixed it.
