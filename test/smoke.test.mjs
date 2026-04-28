// Structural tests for zoho-desk-cli — no network, no auth, no surprises.
// Verifies CLI shape: --version, --help breadth, error semantics, --dry-run.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { run, runJson, REPO_ROOT, CLI } from "./_helpers.mjs";

const RESOURCES = [
  "tickets", "ticket-comments", "ticket-threads", "ticket-attachments",
  "ticket-tags", "ticket-time-entries", "contacts", "accounts", "agents",
  "departments", "organizations", "articles", "products", "search",
];

const TICKET_ACTIONS = [
  "list", "get", "create", "update", "list-archived", "associated-tickets",
  "history", "metrics", "mark-read", "mark-unread", "mark-spam", "close-many",
  "suggest-articles",
];

test("--version prints package.json version", async () => {
  const pkg = JSON.parse(readFileSync(join(REPO_ROOT, "package.json"), "utf8"));
  const r = await run(["--version"]);
  assert.equal(r.exitCode, 0);
  assert.equal(r.stdout.trim(), pkg.version);
});

test("--help lists all resources", async () => {
  const r = await run(["--help"]);
  assert.equal(r.exitCode, 0);
  for (const res of RESOURCES) assert.match(r.stdout, new RegExp(`\\b${res}\\b`));
  assert.match(r.stdout, /\blogin\b/);
});

test("tickets --help lists all actions", async () => {
  const r = await run(["tickets", "--help"]);
  assert.equal(r.exitCode, 0, `tickets --help failed: ${r.stderr}`);
  for (const a of TICKET_ACTIONS) {
    assert.match(r.stdout, new RegExp(`\\b${a}\\b`), `missing action ${a}`);
  }
});

test("<resource> <action> --help shows flag table", async () => {
  const r = await run(["tickets", "create", "--help"]);
  assert.equal(r.exitCode, 0);
  assert.match(r.stdout, /Flags:/);
  assert.match(r.stdout, /--subject/);
  assert.match(r.stdout, /--departmentId/);
});

test("unknown resource → validation_error", async () => {
  const r = await runJson(["nope", "list"], { env: { ZOHO_DESK_API_KEY: "test" } });
  assert.equal(r.exitCode, 1);
  assert.equal(r.errJson.code, "validation_error");
});

test("unknown action → validation_error listing available", async () => {
  const r = await runJson(["tickets", "frobnicate"], { env: { ZOHO_DESK_API_KEY: "test" } });
  assert.equal(r.exitCode, 1);
  assert.equal(r.errJson.code, "validation_error");
  assert.match(r.errJson.message, /list|get|create|update/);
});

test("required flag missing → validation_error (no crash)", async () => {
  const r = await runJson(["tickets", "get"], { env: { ZOHO_DESK_API_KEY: "test" } });
  assert.equal(r.exitCode, 1);
  assert.equal(r.errJson.code, "validation_error");
  assert.match(r.errJson.message, /--id/);
});

test("auth missing → auth_missing", async () => {
  // Redirect the credential store to an empty tmp dir so a real
  // ~/.config/zoho-desk-cli/credentials.json on the dev box doesn't satisfy
  // the lookup and turn this test green for the wrong reason.
  const { mkdtempSync, rmSync } = await import("node:fs");
  const { tmpdir } = await import("node:os");
  const { join } = await import("node:path");
  const tmp = mkdtempSync(join(tmpdir(), "zoho-desk-cli-smoke-"));
  try {
    const r = await runJson(["tickets", "list"], { env: { __ZOHO_DESK_DEV_CONFIG_DIR: tmp } });
    assert.equal(r.exitCode, 1);
    assert.equal(r.errJson.code, "auth_missing");
  } finally { rmSync(tmp, { recursive: true, force: true }); }
});

test("--dry-run does not make network requests", async () => {
  const r = await runJson(["tickets", "list", "--dry-run"], {
    env: { ZOHO_DESK_API_KEY: "test", ZOHO_DESK_BASE_URL: "http://127.0.0.1:1" },
  });
  assert.equal(r.exitCode, 0);
  assert.equal(r.json.__dryRun, true);
  assert.equal(r.json.method, "GET");
});

const SECRET_PATTERNS = [
  /sk_live_[A-Za-z0-9]{20,}/,
  /ghp_[A-Za-z0-9]{20,}/,
  /Bearer\s+[A-Za-z0-9_\-]{30,}/,
  /xoxb-[A-Za-z0-9-]{20,}/,
];

test("source has no hardcoded secrets", () => {
  const src = readFileSync(join(REPO_ROOT, "bin/zoho-desk-cli.mjs"), "utf8");
  for (const p of SECRET_PATTERNS) assert.ok(!p.test(src), `secret pattern ${p} matched`);
});

test("dry-run output does not leak credential-shaped values", async () => {
  const r = await runJson(["tickets", "list", "--dry-run"], {
    env: {
      ZOHO_DESK_API_KEY: "abcdef0123456789abcdef0123456789abcdef",
      ZOHO_DESK_BASE_URL: "http://127.0.0.1:1",
    },
  });
  assert.equal(r.exitCode, 0, r.stderr);
  const dump = JSON.stringify(r.json);
  for (const p of SECRET_PATTERNS) assert.ok(!p.test(dump), `dry-run leaked pattern ${p}`);
  assert.equal(r.json.headers.authorization, "<redacted>");
});

test("bin file is executable (exec-bit set)", () => {
  const mode = statSync(CLI).mode;
  assert.ok(mode & 0o111, `bin file mode ${mode.toString(8)} is missing the exec bit`);
  const out = execFileSync(CLI, ["--version"], { encoding: "utf8", env: { ...process.env, ZOHO_DESK_API_KEY: "x" } });
  assert.match(out.trim(), /^\d+\.\d+\.\d+/);
});

test("every resource × action is reachable via --help", async () => {
  const ACTIONS_BY_RESOURCE = {
    tickets: TICKET_ACTIONS,
    "ticket-comments": ["list", "get", "create", "update", "delete"],
    "ticket-threads": ["list", "get", "get-content", "latest", "create-reply", "create-draft"],
    "ticket-attachments": ["list", "upload", "delete"],
    "ticket-tags": ["list-organization-tags", "associate", "dissociate"],
    "ticket-time-entries": ["list", "get", "create", "update", "delete"],
    contacts: ["list", "get", "create", "update", "delete", "search"],
    accounts: ["list", "get", "create", "update", "delete"],
    agents: ["list", "get"],
    departments: ["list", "get"],
    organizations: ["list", "get", "update"],
    articles: ["list", "get", "create", "update", "delete"],
    products: ["list", "get"],
    search: ["search"],
  };
  for (const [res, actions] of Object.entries(ACTIONS_BY_RESOURCE)) {
    for (const a of actions) {
      const r = await run([res, a, "--help"]);
      assert.equal(r.exitCode, 0, `${res} ${a} --help failed: ${r.stderr}`);
    }
  }
});

test("login --help describes login flags", async () => {
  const r = await run(["login", "--help"]);
  assert.equal(r.exitCode, 0);
  assert.match(r.stdout, /--token/);
  assert.match(r.stdout, /--status/);
  assert.match(r.stdout, /--refresh-token/);
});
