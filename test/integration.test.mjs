// Integration tests against the bundled mock server. Exercises the full
// HTTP path: offset pagination across two pages, multipart upload, the
// orgId header injection, and the structured error map. Auth here is the
// pre-minted access token via ZOHO_DESK_API_KEY (the OAuth-refresh path
// is exercised in test/auth.test.mjs).
import test from "node:test";
import assert from "node:assert/strict";
import { writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { mockApi } from "./_mock-server.mjs";
import { run, runJson } from "./_helpers.mjs";

const ENV = { ZOHO_DESK_API_KEY: "test-token", ZOHO_DESK_ORG_ID: "org-1" };

async function withMock(routes, fn) {
  const server = await mockApi(routes);
  try { await fn(server); } finally { await server.close(); }
}

// ---------- tickets resource ----------

test("tickets list returns data array", async () => {
  await withMock({
    "GET /tickets": { status: 200, body: { data: [{ id: "1" }, { id: "2" }] } },
  }, async (server) => {
    const r = await runJson(["tickets", "list"], { env: { ...ENV, ZOHO_DESK_BASE_URL: server.url } });
    assert.equal(r.exitCode, 0, r.stderr);
    assert.equal(r.json.data.length, 2);
    assert.equal(server.requests[0].method, "GET");
    assert.equal(server.requests[0].path, "/tickets");
  });
});

test("tickets list --all walks offset pages and concatenates", async () => {
  await withMock({
    "GET /tickets": (req) => {
      const from = Number(req.query.from || 0);
      const limit = Number(req.query.limit || 100);
      // Page 1: 100 items at from=0; page 2: 25 items at from=100. Stop on short page.
      if (from === 0 && limit === 100) return { status: 200, body: { data: Array.from({ length: 100 }, (_, i) => ({ id: String(i + 1) })) } };
      if (from === 100 && limit === 100) return { status: 200, body: { data: Array.from({ length: 25 }, (_, i) => ({ id: String(i + 101) })) } };
      return { status: 400, body: { message: "unexpected page" } };
    },
  }, async (server) => {
    const r = await runJson(["tickets", "list", "--all"], { env: { ...ENV, ZOHO_DESK_BASE_URL: server.url } });
    assert.equal(r.exitCode, 0, r.stderr);
    assert.equal(r.json.length, 125);
    assert.equal(server.requests.length, 2);
    assert.equal(server.requests[1].query.from, "100");
  });
});

test("tickets get interpolates id into path", async () => {
  await withMock({
    "GET /tickets/:id": (_req, params) => ({ status: 200, body: { id: params.id, subject: "Where is my order?" } }),
  }, async (server) => {
    const r = await runJson(["tickets", "get", "--id", "42"], { env: { ...ENV, ZOHO_DESK_BASE_URL: server.url } });
    assert.equal(r.exitCode, 0, r.stderr);
    assert.equal(r.json.id, "42");
    assert.equal(server.requests[0].path, "/tickets/42");
  });
});

test("tickets create sends body and orgId header", async () => {
  await withMock({
    "POST /tickets": (req) => ({ status: 201, body: { id: "new", ...req.body } }),
  }, async (server) => {
    const r = await runJson(
      ["tickets", "create", "--subject", "Help", "--departmentId", "dep-1", "--contactId", "c-1"],
      { env: { ...ENV, ZOHO_DESK_BASE_URL: server.url } }
    );
    assert.equal(r.exitCode, 0, r.stderr);
    assert.equal(r.json.id, "new");
    assert.equal(server.requests[0].headers.orgid, "org-1");
    assert.deepEqual(server.requests[0].body, { subject: "Help", departmentId: "dep-1", contactId: "c-1" });
  });
});

test("tickets update sends PATCH with body", async () => {
  await withMock({
    "PATCH /tickets/:id": (req, params) => ({ status: 200, body: { id: params.id, ...req.body } }),
  }, async (server) => {
    const r = await runJson(
      ["tickets", "update", "--id", "7", "--status", "Closed"],
      { env: { ...ENV, ZOHO_DESK_BASE_URL: server.url } }
    );
    assert.equal(r.exitCode, 0, r.stderr);
    assert.equal(server.requests[0].body.status, "Closed");
  });
});

test("tickets update --cf places custom fields under the top-level 'cf' key, not 'customFields'", async () => {
  await withMock({
    "PATCH /tickets/:id": (req, params) => ({ status: 200, body: { id: params.id, ...req.body } }),
  }, async (server) => {
    const r = await runJson(
      ["tickets", "update", "--id", "7", "--cf", '{"cf_ai_intent":"refund-confirmation"}'],
      { env: { ...ENV, ZOHO_DESK_BASE_URL: server.url } }
    );
    assert.equal(r.exitCode, 0, r.stderr);
    assert.deepEqual(server.requests[0].body, { cf: { cf_ai_intent: "refund-confirmation" } });
    assert.equal(server.requests[0].body.customFields, undefined);
  });
});

test("tickets update --cf with invalid JSON errors instead of silently dropping the field", async () => {
  await withMock({
    "PATCH /tickets/:id": (req, params) => ({ status: 200, body: { id: params.id, ...req.body } }),
  }, async (server) => {
    const r = await runJson(
      ["tickets", "update", "--id", "7", "--cf", "{not valid json"],
      { env: { ...ENV, ZOHO_DESK_BASE_URL: server.url } }
    );
    assert.equal(r.exitCode, 1);
    assert.equal(server.requests.length, 0, "must fail before sending the request");
  });
});

test("tickets mark-read POSTs to /tickets/:id/markAsRead", async () => {
  await withMock({
    "POST /tickets/:id/markAsRead": (_req, params) => ({ status: 200, body: { id: params.id, isRead: true } }),
  }, async (server) => {
    const r = await runJson(["tickets", "mark-read", "--id", "42"], { env: { ...ENV, ZOHO_DESK_BASE_URL: server.url } });
    assert.equal(r.exitCode, 0, r.stderr);
    assert.equal(server.requests[0].path, "/tickets/42/markAsRead");
  });
});

test("tickets close-many sends ids array in body", async () => {
  await withMock({
    "POST /tickets/closeMany": (req) => ({ status: 200, body: { received: req.body } }),
  }, async (server) => {
    const r = await runJson(["tickets", "close-many", "--ids", "a,b,c"], { env: { ...ENV, ZOHO_DESK_BASE_URL: server.url } });
    assert.equal(r.exitCode, 0, r.stderr);
    assert.deepEqual(server.requests[0].body, { ids: ["a", "b", "c"] });
  });
});

// ---------- ticket-comments sub-resource ----------

test("ticket-comments list interpolates parent ticketId", async () => {
  await withMock({
    "GET /tickets/:ticketId/comments": (_req, params) => ({ status: 200, body: { data: [{ id: "c1", parent: params.ticketId }] } }),
  }, async (server) => {
    const r = await runJson(["ticket-comments", "list", "--ticketId", "100"], { env: { ...ENV, ZOHO_DESK_BASE_URL: server.url } });
    assert.equal(r.exitCode, 0, r.stderr);
    assert.equal(server.requests[0].path, "/tickets/100/comments");
  });
});

test("ticket-threads list does not double-send ticketId in query (issue #4)", async () => {
  await withMock({
    "GET /tickets/:ticketId/threads": (_req, params) => ({ status: 200, body: { data: [{ id: "t1", parent: params.ticketId }] } }),
  }, async (server) => {
    const r = await runJson(["ticket-threads", "list", "--ticketId", "100", "--limit", "5"], { env: { ...ENV, ZOHO_DESK_BASE_URL: server.url } });
    assert.equal(r.exitCode, 0, r.stderr);
    assert.equal(server.requests[0].path, "/tickets/100/threads");
    assert.equal(server.requests[0].query.ticketId, undefined);
    assert.equal(server.requests[0].query.limit, "5");
  });
});

test("ticket-threads latest does not double-send ticketId in query (issue #4)", async () => {
  await withMock({
    "GET /tickets/:ticketId/latestThread": (_req, params) => ({ status: 200, body: { id: "t1", parent: params.ticketId } }),
  }, async (server) => {
    const r = await runJson(["ticket-threads", "latest", "--ticketId", "100"], { env: { ...ENV, ZOHO_DESK_BASE_URL: server.url } });
    assert.equal(r.exitCode, 0, r.stderr);
    assert.equal(server.requests[0].path, "/tickets/100/latestThread");
    assert.equal(server.requests[0].query.ticketId, undefined);
  });
});

test("ticket-comments create sends content + contentType in body, no ticketId", async () => {
  await withMock({
    "POST /tickets/:ticketId/comments": (req, params) => ({ status: 201, body: { id: "c2", ...req.body, parent: params.ticketId }}),
  }, async (server) => {
    const r = await runJson(
      ["ticket-comments", "create", "--ticketId", "100", "--content", "note", "--contentType", "plainText", "--isPublic", "false"],
      { env: { ...ENV, ZOHO_DESK_BASE_URL: server.url } }
    );
    assert.equal(r.exitCode, 0, r.stderr);
    // isPublic must be a real JSON boolean — Desk's addCommentInput sets
    // additionalProperties:false, so the old `visibility` string was rejected
    // outright with 422. See knowledge/comment-ispublic-not-visibility.md.
    assert.deepEqual(server.requests[0].body, { content: "note", contentType: "plainText", isPublic: false });
    assert.equal(server.requests[0].path, "/tickets/100/comments");
  });
});

test("ticket-comments create coerces --isPublic true to a boolean, not a string", async () => {
  await withMock({
    "POST /tickets/:ticketId/comments": (req) => ({ status: 201, body: { id: "c3", ...req.body }}),
  }, async (server) => {
    const r = await runJson(
      ["ticket-comments", "create", "--ticketId", "100", "--content", "public reply", "--isPublic", "true"],
      { env: { ...ENV, ZOHO_DESK_BASE_URL: server.url } }
    );
    assert.equal(r.exitCode, 0, r.stderr);
    assert.equal(server.requests[0].body.isPublic, true);
    assert.equal(typeof server.requests[0].body.isPublic, "boolean");
  });
});

test("ticket-threads to/cc/bcc are sent as comma-separated strings, not arrays", async () => {
  await withMock({
    "POST /tickets/:ticketId/draftReply": (req) => ({ status: 200, body: { id: "d1", status: "DRAFT", ...req.body }}),
  }, async (server) => {
    const r = await runJson(
      ["ticket-threads", "create-draft", "--ticketId", "100", "--content", "hi",
       "--fromEmailAddress", "support@example.com", "--to", "a@x.com, b@y.com"],
      { env: { ...ENV, ZOHO_DESK_BASE_URL: server.url } }
    );
    assert.equal(r.exitCode, 0, r.stderr);
    // The OAS types `to` as a string with a comma-separated pattern. An array
    // gets a 422 naming /to. See knowledge/reply-recipients-are-strings.md.
    assert.equal(server.requests[0].body.to, "a@x.com,b@y.com");
    assert.equal(typeof server.requests[0].body.to, "string");
  });
});

test("ticket-threads update-draft PATCHes /draftReply/:id", async () => {
  await withMock({
    "PATCH /tickets/:ticketId/draftReply/:id": (req, params) => ({
      status: 200, body: { id: params.id, status: "DRAFT", ...req.body },
    }),
  }, async (server) => {
    const r = await runJson(
      ["ticket-threads", "update-draft", "--ticketId", "100", "--id", "d1",
       "--content", "revised", "--fromEmailAddress", "support@example.com"],
      { env: { ...ENV, ZOHO_DESK_BASE_URL: server.url } }
    );
    assert.equal(r.exitCode, 0, r.stderr);
    assert.equal(server.requests[0].method, "PATCH");
    assert.equal(server.requests[0].path, "/tickets/100/draftReply/d1");
    assert.equal(server.requests[0].body.content, "revised");
  });
});

// ---------- ticket-tags sub-resource ----------

test("ticket-tags associate posts {tags:[...]} to /associateTag", async () => {
  await withMock({
    "POST /tickets/:id/associateTag": (req, params) => ({ status: 200, body: { id: params.id, tags: req.body.tags } }),
  }, async (server) => {
    const r = await runJson(["ticket-tags", "associate", "--id", "42", "--tags", "Refund,B2B"], { env: { ...ENV, ZOHO_DESK_BASE_URL: server.url } });
    assert.equal(r.exitCode, 0, r.stderr);
    assert.deepEqual(server.requests[0].body, { tags: ["Refund", "B2B"] });
    assert.equal(server.requests[0].path, "/tickets/42/associateTag");
  });
});

// ---------- ticket-attachments + multipart ----------

test("ticket-attachments upload posts multipart/form-data with --file", async () => {
  const tmp = mkdtempSync(join(tmpdir(), "zoho-desk-mp-"));
  const filePath = join(tmp, "packing-slip.txt");
  writeFileSync(filePath, "PACKING SLIP");
  try {
    await withMock({
      "POST /tickets/:ticketId/attachments": (req, params) => ({ status: 200, body: { id: params.ticketId, contentType: req.headers["content-type"], rawLen: req.raw.length } }),
    }, async (server) => {
      const r = await runJson(["ticket-attachments", "upload", "--ticketId", "42", "--file", filePath], { env: { ...ENV, ZOHO_DESK_BASE_URL: server.url } });
      assert.equal(r.exitCode, 0, r.stderr);
      assert.match(r.json.contentType, /multipart\/form-data/);
      assert.ok(r.json.rawLen > 0, "raw multipart body should be non-empty");
    });
  } finally { rmSync(tmp, { recursive: true, force: true }); }
});

// ---------- contacts ----------

test("contacts get interpolates id", async () => {
  await withMock({
    "GET /contacts/:id": (_req, params) => ({ status: 200, body: { id: params.id, email: "x@y.z" } }),
  }, async (server) => {
    const r = await runJson(["contacts", "get", "--id", "c-9"], { env: { ...ENV, ZOHO_DESK_BASE_URL: server.url } });
    assert.equal(r.exitCode, 0, r.stderr);
    assert.equal(server.requests[0].path, "/contacts/c-9");
  });
});

// ---------- organizations: orgId header NOT required ----------

test("organizations list still sends orgId header (we send it everywhere; harmless on /organizations)", async () => {
  await withMock({
    "GET /organizations": { status: 200, body: { data: [{ id: "org-9" }] } },
  }, async (server) => {
    const r = await runJson(["organizations", "list"], { env: { ...ENV, ZOHO_DESK_BASE_URL: server.url } });
    assert.equal(r.exitCode, 0, r.stderr);
    assert.equal(server.requests[0].headers.orgid, "org-1");
  });
});

// ---------- error paths ----------

test("404 → not_found", async () => {
  await withMock({ "GET /tickets/:id": { status: 404, body: { message: "nope" } } }, async (server) => {
    const r = await runJson(["tickets", "get", "--id", "999"], { env: { ...ENV, ZOHO_DESK_BASE_URL: server.url } });
    assert.equal(r.exitCode, 1);
    assert.equal(r.errJson.code, "not_found");
    assert.equal(r.errJson.retryable, false);
  });
});

test("422 → validation_error with details", async () => {
  await withMock({ "POST /tickets": { status: 422, body: { message: "bad", errors: ["subject required"] } } }, async (server) => {
    const r = await runJson(["tickets", "create", "--subject", ""], { env: { ...ENV, ZOHO_DESK_BASE_URL: server.url } });
    assert.equal(r.exitCode, 1);
    assert.equal(r.errJson.code, "validation_error");
    assert.ok(r.errJson.details);
  });
});

test("429 with Retry-After → rate_limited + retryAfter", async () => {
  await withMock({ "GET /tickets": { status: 429, headers: { "retry-after": "30" }, body: { message: "slow down" } } }, async (server) => {
    const r = await runJson(["tickets", "list"], { env: { ...ENV, ZOHO_DESK_BASE_URL: server.url } });
    assert.equal(r.exitCode, 1);
    assert.equal(r.errJson.code, "rate_limited");
    assert.equal(r.errJson.retryable, true);
    assert.equal(r.errJson.retryAfter, 30);
  });
});

test("500 → server_error retryable", async () => {
  await withMock({ "GET /tickets": { status: 500, body: { message: "boom" } } }, async (server) => {
    const r = await runJson(["tickets", "list"], { env: { ...ENV, ZOHO_DESK_BASE_URL: server.url } });
    assert.equal(r.exitCode, 1);
    assert.equal(r.errJson.code, "server_error");
    assert.equal(r.errJson.retryable, true);
  });
});

test("network down → network_error", async () => {
  const server = await mockApi({});
  const url = server.url;
  await server.close();
  const r = await runJson(["tickets", "list"], { env: { ...ENV, ZOHO_DESK_BASE_URL: url } });
  assert.equal(r.exitCode, 1);
  assert.equal(r.errJson.code, "network_error");
  assert.equal(r.errJson.retryable, true);
});

test("BASE_URL override is honored", async () => {
  await withMock({ "GET /tickets": { status: 200, body: { data: [] } } }, async (server) => {
    const r = await runJson(["tickets", "list"], { env: { ...ENV, ZOHO_DESK_BASE_URL: server.url } });
    assert.equal(r.exitCode, 0);
    assert.equal(server.requests.length, 1);
  });
});

test("user-agent header is sent", async () => {
  await withMock({ "GET /tickets": { status: 200, body: { data: [] } } }, async (server) => {
    await runJson(["tickets", "list"], { env: { ...ENV, ZOHO_DESK_BASE_URL: server.url } });
    assert.match(server.requests[0].headers["user-agent"], /zoho-desk-cli\//);
  });
});

test("Authorization: Zoho-oauthtoken wire prefix is used (not Bearer)", async () => {
  await withMock({ "GET /tickets": { status: 200, body: { data: [] } } }, async (server) => {
    await runJson(["tickets", "list"], { env: { ...ENV, ZOHO_DESK_BASE_URL: server.url } });
    assert.equal(server.requests[0].headers.authorization, "Zoho-oauthtoken test-token");
  });
});
