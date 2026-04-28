---
name: zoho-desk-cli-workflow
description: Drive end-to-end workflows on the Zoho Desk REST API v1 via zoho-desk-cli — tickets, comments, threads, attachments, tags, time entries, contacts, accounts, agents, departments, organizations, articles, products, and search. Use whenever the user asks to list/get/create/update/delete any of these, send replies, log time, manage tags, fetch the help center, or chain Zoho Desk operations together.
allowed-tools:
  - Bash
  - Read
  - Write
---

# zoho-desk-cli-workflow

Wrap the [Zoho Desk REST API v1](https://desk.zoho.com/DeskAPIDocument) via `zoho-desk-cli`. The CLI handles OAuth refresh, regional DC routing, and the `orgId` header so the caller can focus on business logic.

**Before running any command, read every file in `knowledge/`.**

## Triggers

- User says `/zoho-desk-cli` or `/zoho-desk`
- User asks to manipulate Zoho Desk tickets, comments, threads, attachments, tags, time entries, contacts, accounts, agents, departments, organizations, articles, products, or run a Desk search
- User asks to send a reply, log time on a ticket, or attach a file
- User asks to fetch the help center / KB articles

## Setup

The CLI needs OAuth credentials. Either:

- Set in env: `ZOHO_DESK_CLIENT_ID`, `ZOHO_DESK_CLIENT_SECRET`, `ZOHO_DESK_REFRESH_TOKEN`, `ZOHO_DESK_DC`, `ZOHO_DESK_ORG_ID`. The CLI mints an access token on demand and caches it.
- Or run `zoho-desk-cli login --refresh-token <r> --client-id <id> --client-secret <s>` to persist OAuth creds at `~/.config/zoho-desk-cli/credentials.json`.

Check status: `zoho-desk-cli login --status --json`.

For tests: `ZOHO_DESK_BASE_URL=http://127.0.0.1:<port>` (bypasses DC routing).

## Quick reference

| Resource | Actions | Notes |
|---|---|---|
| `tickets` | list, get, create, update, list-archived, associated-tickets, history, metrics, mark-read, mark-unread, mark-spam, close-many, suggest-articles | Offset pagination via `--all` |
| `ticket-comments` | list, get, create, update, delete | **Pass `--contentType plainText` for multi-line notes** (default html collapses newlines) |
| `ticket-threads` | list, get, get-content, latest, create-reply, create-draft | `create-reply` calls `/sendReply`; `create-draft` calls `/draftReply` |
| `ticket-attachments` | list, upload, delete | Multipart upload via `--file` |
| `ticket-tags` | list-organization-tags, associate, dissociate | **Use these — the documented `/tickets/{id}/tags` returns 405 on India DC** |
| `ticket-time-entries` | list, get, create, update, delete | |
| `contacts` | list, get, create, update, delete, search | |
| `accounts` | list, get, create, update, delete | |
| `agents` | list, get | Read-only |
| `departments` | list, get | Read-only |
| `organizations` | list, get, update | `list` is the ONLY endpoint that doesn't need the `orgId` header |
| `articles` | list, get, create, update, delete | KB articles |
| `products` | list, get | |
| `search` | search | Cross-module |

The login command is dispatched separately: `zoho-desk-cli login [--token <t>] [--refresh-token <r> --client-id <i> --client-secret <s>] [--status]`.

Use `zoho-desk-cli <resource> <action> --help` for per-action flags.

## Global flags

- `--json` — force JSON output (auto when piped)
- `--dry-run` — print request without sending (auth headers redacted)
- `--show-secrets` — disable redaction in dry-run (debug only)
- `--verbose` — print response status & headers to stderr
- `--all` — auto-paginate list actions (offset)
- `--version`, `-v`
- `--help`, `-h`

## Knowledge system

Read every file in `knowledge/` before issuing commands. Knowledge files capture API quirks, business rules, and patterns. After a non-trivial command sequence, append new findings as `knowledge/<short-topic>.md` with frontmatter `type:` set to `gotcha`, `pattern`, `shortcut`, `quirk`, or `business-rule`.

## Common workflows

### 1. Daily ticket triage

```
zoho-desk-cli tickets list --status Open --include contacts,assignee --limit 50 --json | jq '.data[] | {id, ticketNumber, subject, contact: .contact.email}'
```

### 2. Reply to a ticket

```
zoho-desk-cli ticket-threads create-reply --ticketId 123456789 \
  --fromEmailAddress "support@fixcoffee.in" \
  --to "customer@example.com" \
  --content "<p>Thanks — we've issued the refund.</p>"
```

### 3. Add an internal note (keep newlines)

```
zoho-desk-cli ticket-comments create --ticketId 123456789 \
  --content "Spoke to courier — package was delivered yesterday.\nWill follow up tomorrow." \
  --contentType plainText \
  --visibility internal
```

### 4. Tag a ticket (India DC works only via associateTag)

```
zoho-desk-cli ticket-tags associate --id 123456789 --tags "Refund,B2B"
```

### 5. Attach a packing slip

```
zoho-desk-cli ticket-attachments upload --ticketId 123456789 --file ./packing-slip.pdf
```

### 6. Walk all archived tickets

```
zoho-desk-cli tickets list-archived --all --json > archived.json
```

### 7. Discover the org id

```
zoho-desk-cli organizations list --json | jq '.data[].id'
# Then export ZOHO_DESK_ORG_ID=<that-value>
```
