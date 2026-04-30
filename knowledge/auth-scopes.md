---
type: pattern
applies-to: ["*"]
source: docs
confidence: high
extracted: 2026-04-28
---

# OAuth scopes

Refresh tokens are scope-locked at generation time. Scopes are NOT additive to an existing token — adding a missing scope means generating a new refresh token from the [Self Client](https://api-console.zoho.com).

## Scopes that cover the resources this CLI exposes

| Scope | Covers |
|---|---|
| `Desk.tickets.ALL` | tickets, ticket-comments, ticket-threads, ticket-attachments, ticket-tags, ticket-time-entries |
| `Desk.contacts.ALL` | contacts, accounts (Zoho groups them) |
| `Desk.basic.ALL` | agents, departments, products |
| `Desk.search.READ` | search |
| `Desk.settings.ALL` | organizations (update + read), agents (admin fields) |
| `Desk.articles.ALL` | articles |
| `Desk.tasks.ALL` | tasks (not currently exposed) |
| `Desk.events.ALL` | events (not currently exposed) |

## Recommended bootstrap scope set

For a typical full-coverage support workflow (read tickets, reply via threads, manage contacts + tags, search, manage articles):

```
Desk.tickets.ALL Desk.contacts.ALL Desk.basic.ALL Desk.search.READ Desk.settings.ALL Desk.articles.ALL
```

Generate the refresh token in the api-console UI, then export the triplet.

## Symptom: `forbidden` on a specific endpoint

If `tickets list` works but `articles create` fails with `forbidden`, the refresh token was generated without `Desk.articles.ALL`. Mint a new one with the missing scope.
