---
name: zoho-desk-cli-knowledge
description: Capture and consult business rules and runtime quirks for the Zoho Desk REST API v1. Use when the user asks "what are the gotchas with this API?", needs to record a finding from a live API run, or wants to look up India-DC tag endpoint, comment contentType, OAuth scope, or orgId-header rules.
allowed-tools:
  - Read
  - Write
---

# zoho-desk-cli-knowledge

API knowledge for Zoho Desk lives under `knowledge/`. Each file has YAML frontmatter and a free-form body.

## When to read

Before any non-trivial workflow, read every file in `knowledge/`. The files are small by design — meant to be read in full, not searched.

## When to write

After a workflow surfaces a non-obvious finding (an undocumented constraint, a sequencing requirement, a plan-tier limit, an enum value not in the docs), append a new file. Filename: `knowledge/<short-topic>.md`. Frontmatter:

```yaml
---
type: gotcha | pattern | shortcut | quirk | business-rule
applies-to: ["tickets.create", "ticket-tags.associate"]   # optional but useful
source: docs | runtime
confidence: high | medium | low
extracted: 2026-04-28
---
```

Body: prose. Cite the surface that produced the finding (response message, API error, dashboard string). Don't include API secrets.

## Existing knowledge

| File | Type | Applies to |
|---|---|---|
| `knowledge/oauth-and-dc-routing.md` | business-rule | every command |
| `knowledge/orgid-header.md` | business-rule | every command except `organizations.list` |
| `knowledge/india-dc-tag-endpoints.md` | gotcha | `ticket-tags.associate`, `ticket-tags.dissociate` |
| `knowledge/comment-content-type.md` | gotcha | `ticket-comments.create`, `ticket-comments.update` |
| `knowledge/offset-pagination.md` | pattern | every list action |
| `knowledge/rate-limit.md` | pattern | every request |
| `knowledge/query-flags-and-broken-list-filters.md` | pattern | runtime substrate (kept verbatim from clify exemplar) |

## Anti-patterns

- ❌ Don't write nuance prose into `knowledge/` if the corresponding `.clify.json.nuances.*` field isn't set; the validation gate cross-references them.
- ❌ Don't duplicate help text — the CLI's `--help` is the source of truth for flag shapes.
- ❌ Don't keep stale entries. When the API changes (`clify sync-check` reports drift), prune knowledge that no longer applies.
