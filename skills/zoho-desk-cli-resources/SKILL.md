---
name: zoho-desk-cli-resources
description: Quick reference for every Zoho Desk REST API v1 resource × action exposed by zoho-desk-cli — tickets, ticket-comments, ticket-threads, ticket-attachments, ticket-tags, ticket-time-entries, contacts, accounts, agents, departments, organizations, articles, products, search.
allowed-tools:
  - Bash
  - Read
---

# zoho-desk-cli-resources

Resource × action quick reference. When in doubt, prefer `zoho-desk-cli <resource> <action> --help` — the help text is generated from the same registry the dispatcher reads and never drifts.

## tickets

| Action | Method | Path | Required | Notable optional |
|---|---|---|---|---|
| list | GET | /tickets | — | `--from`, `--limit`, `--status`, `--assignee`, `--departmentId`, `--channel`, `--priority`, `--sortBy`, `--include`, `--viewId`, global `--all` |
| get | GET | /tickets/:id | `--id` | `--include contacts,assignee,departments,team,products,skills` |
| create | POST | /tickets | — | `--subject`, `--description`, `--contactId`, `--departmentId`, `--status`, `--priority`, `--category`, `--channel`, `--assigneeId`, `--email`, `--phone`, `--body` |
| update | PATCH | /tickets/:id | `--id` | same body fields as create |
| list-archived | GET | /tickets/archived | — | `--from`, `--limit`, `--status` |
| associated-tickets | GET | /tickets/:id/associatedTickets | `--id` | — |
| history | GET | /tickets/:id/history | `--id` | `--from`, `--limit` |
| metrics | GET | /tickets/:id/metrics | `--id` | — |
| mark-read | POST | /tickets/:id/markAsRead | `--id` | — |
| mark-unread | POST | /tickets/:id/markAsUnread | `--id` | — |
| mark-spam | POST | /tickets/:id/markAsSpam | `--id` | `--isSpam`, `--contactSpam` |
| close-many | POST | /tickets/closeMany | — | `--ids "id1,id2"` or `--body` |
| suggest-articles | POST | /tickets/:id/suggestArticles | `--id` | — |

## ticket-comments

| Action | Method | Path | Required | Notable optional |
|---|---|---|---|---|
| list | GET | /tickets/:ticketId/comments | `--ticketId` | `--from`, `--limit`, `--sortBy`, `--include` |
| get | GET | /tickets/:ticketId/comments/:id | `--ticketId`, `--id` | `--include` |
| create | POST | /tickets/:ticketId/comments | `--ticketId` | `--content`, **`--contentType plainText`**, `--visibility public|internal` |
| update | PATCH | /tickets/:ticketId/comments/:id | `--ticketId`, `--id` | body fields |
| delete | DELETE | /tickets/:ticketId/comments/:id | `--ticketId`, `--id` | — |

> **`contentType` default is `html`**, which collapses newlines. Pass `--contentType plainText` for normal multi-line notes.

## ticket-threads

| Action | Method | Path | Required | Notable optional |
|---|---|---|---|---|
| list | GET | /tickets/:ticketId/threads | `--ticketId` | `--from`, `--limit`, `--include plainText,attachments,assignee,summary` |
| get | GET | /tickets/:ticketId/threads/:id | `--ticketId`, `--id` | `--include` |
| get-content | GET | /tickets/:ticketId/threads/:id/content | `--ticketId`, `--id` | — (returns full HTML body) |
| latest | GET | /tickets/:ticketId/latestThread | `--ticketId` | — |
| create-reply | POST | /tickets/:ticketId/sendReply | `--ticketId` | `--content`, `--contentType`, `--fromEmailAddress`, `--to`, `--cc`, `--bcc`, `--channel` (default EMAIL) |
| create-draft | POST | /tickets/:ticketId/draftReply | `--ticketId` | same as create-reply (no send) |

## ticket-attachments

| Action | Method | Path | Required | Notes |
|---|---|---|---|---|
| list | GET | /tickets/:ticketId/attachments | `--ticketId` | `--from`, `--limit` |
| upload | POST | /tickets/:ticketId/attachments | `--ticketId`, `--file` | multipart/form-data |
| delete | DELETE | /tickets/:ticketId/attachments/:id | `--ticketId`, `--id` | — |

## ticket-tags

| Action | Method | Path | Required | Notes |
|---|---|---|---|---|
| list-organization-tags | GET | /ticketTags | — | `--from`, `--limit`, `--searchStr` |
| associate | POST | /tickets/:id/associateTag | `--id`, `--tags "a,b,c"` | **Use this — `/tickets/{id}/tags` returns 405 on India DC** |
| dissociate | POST | /tickets/:id/dissociateTag | `--id`, `--tags "a,b"` | |

## ticket-time-entries

| Action | Method | Path | Required | Notable |
|---|---|---|---|---|
| list | GET | /tickets/:ticketId/timeEntry | `--ticketId` | `--from`, `--limit` |
| get | GET | /tickets/:ticketId/timeEntry/:id | `--ticketId`, `--id` | — |
| create | POST | /tickets/:ticketId/timeEntry | `--ticketId` | `--hours`, `--agentId`, `--billable`, `--executedTime`, `--description` |
| update | PATCH | /tickets/:ticketId/timeEntry/:id | `--ticketId`, `--id` | body fields |
| delete | DELETE | /tickets/:ticketId/timeEntry/:id | `--ticketId`, `--id` | — |

## contacts

| Action | Method | Path | Required | Notable |
|---|---|---|---|---|
| list | GET | /contacts | — | `--from`, `--limit`, `--sortBy`, `--viewId`, `--include` |
| get | GET | /contacts/:id | `--id` | `--include account,owner` |
| create | POST | /contacts | — | `--firstName`, `--lastName`, `--email`, `--phone`, `--accountId`, `--type` |
| update | PATCH | /contacts/:id | `--id` | body fields |
| delete | DELETE | /contacts/:id | `--id` | — |
| search | GET | /contacts/search | — | `--email`, `--phone`, `--firstName`, `--lastName` |

## accounts

| Action | Method | Path | Required | Notable |
|---|---|---|---|---|
| list | GET | /accounts | — | `--from`, `--limit`, `--sortBy`, `--viewId` |
| get | GET | /accounts/:id | `--id` | — |
| create | POST | /accounts | — | `--accountName`, `--email`, `--phone`, `--website`, `--industry` |
| update | PATCH | /accounts/:id | `--id` | body fields |
| delete | DELETE | /accounts/:id | `--id` | — |

## agents, departments, products

Read-only: `list` and `get`. Filter agents with `--status ACTIVE|DISABLED` or `--searchStr`.

## organizations

| Action | Method | Path | Notes |
|---|---|---|---|
| list | GET | /organizations | **Only endpoint that doesn't need the orgId header** — use this to discover your org id |
| get | GET | /organizations/:id | — |
| update | PATCH | /organizations/:id | admin scope |

## articles

KB articles. `list / get / create / update / delete`. Filter list by `--category`, `--permission ALL|REGISTERED|AGENTS`, `--status Published|Draft`, `--sortBy createdTime|modifiedTime|rating`.

## search

`zoho-desk-cli search search --module Tickets --searchStr "<text>"` — runs a search across one module. Modules: Tickets, Contacts, Accounts, Articles, Products, Tasks. Pass `--_all true` to search every module.

## Patterns shared across resources

- **Offset pagination** — `list` actions accept `--from <offset>` and `--limit <size>`. Combined with `--all`, the CLI walks pages until a short page is returned.
- **orgId injection** — set `ZOHO_DESK_ORG_ID` once in env; the CLI puts it on every request except `/organizations`.
- **Multipart upload** — `ticket-attachments upload` accepts `--file <path>` and posts `multipart/form-data` with field name `file`.
- **Raw JSON escape hatch** — every `create`/`update` action accepts `--body '<json>'` to send a raw JSON payload instead of individual flags. Useful when the spec gains a new field before the CLI is regenerated.
