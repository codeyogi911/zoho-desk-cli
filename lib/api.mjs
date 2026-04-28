// HTTP layer: apiRequest + offset-pagination iterator.
//
// `apiRequest` handles auth injection, multipart uploads, dry-run secret
// redaction, verbose logging, and Zoho Desk specifics:
//   - Per-DC base URL (desk.zoho.<dc>) — selected via ZOHO_DESK_DC.
//   - The `orgId` header (auto-injected from ZOHO_DESK_ORG_ID).
import { readFileSync, existsSync } from "node:fs";
import { errorOut } from "./output.mjs";
import { applyAuth } from "./auth.mjs";
import { loadCredentials } from "./config.mjs";

const ZOHO_DESK_HOSTS = {
  com: "desk.zoho.com",
  eu: "desk.zoho.eu",
  in: "desk.zoho.in",
  "com.au": "desk.zoho.com.au",
  jp: "desk.zoho.jp",
  ca: "desk.zohocloud.ca",
  "com.cn": "desk.zoho.com.cn",
  sa: "desk.zoho.sa",
};

function resolveBaseUrl() {
  if (process.env.ZOHO_DESK_BASE_URL) return process.env.ZOHO_DESK_BASE_URL.replace(/\/$/, "");
  // Env wins, then stored creds' `dc` (persisted at refresh time), then "com".
  // Letting the cache supply DC means the CLI works from any directory once
  // it has been authenticated once with the right regional credentials.
  let dc = (process.env.ZOHO_DESK_DC || "").trim();
  if (!dc) {
    const stored = loadCredentials();
    if (stored && stored.dc) dc = String(stored.dc).trim();
  }
  if (!dc) dc = "com";
  const host = ZOHO_DESK_HOSTS[dc];
  if (!host) errorOut("validation_error", `Unknown ZOHO_DESK_DC: ${dc}. Use one of: ${Object.keys(ZOHO_DESK_HOSTS).join(", ")}.`);
  return `https://${host}/api/v1`;
}

function resolveOrgId() {
  if (process.env.ZOHO_DESK_ORG_ID) return process.env.ZOHO_DESK_ORG_ID;
  const stored = loadCredentials();
  return stored && stored.orgId ? stored.orgId : null;
}

export function getBaseUrl() { return resolveBaseUrl(); }

const SECRET_HEADER_KEYS = new Set(["authorization", "x-api-key", "proxy-authorization", "cookie", "set-cookie"]);
const SECRET_KEY_PATTERN = /(token|secret|key|cookie|auth|password)/i;

function redactHeaders(headers) {
  const out = {};
  for (const [k, v] of Object.entries(headers)) {
    const lower = k.toLowerCase();
    if (SECRET_HEADER_KEYS.has(lower) || SECRET_KEY_PATTERN.test(lower)) {
      out[k] = "<redacted>";
    } else {
      out[k] = v;
    }
  }
  return out;
}

export async function apiRequest({ method, path, query, body, headers = {}, dryRun, verbose, idempotencyKey, ifMatch, file, fileField = "file", version = "0.0.0", showSecrets = false }) {
  const url = new URL(resolveBaseUrl() + path);
  if (query) {
    for (const [k, v] of Object.entries(query)) {
      if (v !== undefined && v !== null && v !== "") url.searchParams.set(k, String(v));
    }
  }

  const reqHeaders = { "user-agent": `zoho-desk-cli/${version}`, ...headers };

  // orgId is required by every endpoint except /organizations. Inject from
  // env unless the caller already set one. Zoho's OAuth tokens carry org
  // context too, so the header is belt-and-suspenders — but it's how the
  // docs say to call the API.
  const orgId = resolveOrgId();
  if (orgId && !reqHeaders.orgId && !reqHeaders.orgid) reqHeaders.orgId = orgId;

  const auth = await applyAuth(reqHeaders);
  if (!auth.ok) {
    const detail = auth.reason && auth.reason !== "auth_missing" ? ` (${auth.reason})` : "";
    errorOut("auth_missing", `Set ZOHO_DESK_API_KEY or the OAuth triplet (or run 'zoho-desk-cli login --refresh-token <r> --client-id <i> --client-secret <s>') to authenticate.${detail}`);
  }

  let reqBody;
  if (file) {
    if (!existsSync(file)) errorOut("validation_error", `File not found: ${file}`);
    const fd = new FormData();
    const buf = readFileSync(file);
    const blob = new Blob([buf]);
    fd.append(fileField, blob, file.split("/").pop());
    reqBody = fd;
  } else if (body !== undefined && method !== "GET" && method !== "DELETE") {
    reqHeaders["content-type"] = "application/json";
    reqBody = JSON.stringify(body);
  }

  if (idempotencyKey) reqHeaders["idempotency-key"] = idempotencyKey;
  if (ifMatch) reqHeaders["if-match"] = ifMatch;

  if (dryRun) {
    const safeHeaders = showSecrets ? reqHeaders : redactHeaders(reqHeaders);
    return { __dryRun: true, method, url: url.toString(), headers: safeHeaders, body: body ?? null };
  }

  let res;
  try {
    res = await fetch(url, { method, headers: reqHeaders, body: reqBody });
  } catch (err) {
    if (err.name === "AbortError" || /timeout/i.test(err.message || "")) {
      errorOut("timeout", `Request timed out: ${err.message}`, { retryable: true });
    }
    errorOut("network_error", `Network error: ${err.message}`, { retryable: true });
  }

  const status = res.status;
  const retryAfterHeader = res.headers.get("retry-after");
  const retryAfter = retryAfterHeader ? Number(retryAfterHeader) : undefined;

  let parsed;
  const text = await res.text();
  try { parsed = text ? JSON.parse(text) : null; } catch { parsed = text; }

  if (verbose) {
    const headerObj = {};
    res.headers.forEach((v, k) => { headerObj[k] = v; });
    process.stderr.write(JSON.stringify({ status, headers: headerObj }) + "\n");
  }

  if (status >= 200 && status < 300) return parsed;

  const baseMsg = parsed && typeof parsed === "object" && parsed.message ? parsed.message : `HTTP ${status}`;
  if (status === 401) errorOut("auth_invalid", baseMsg);
  if (status === 403) errorOut("forbidden", baseMsg);
  if (status === 404) errorOut("not_found", baseMsg);
  if (status === 409) errorOut("conflict", baseMsg);
  if (status === 400 || status === 422) errorOut("validation_error", baseMsg, { details: parsed });
  if (status === 429) errorOut("rate_limited", `Rate limited.${retryAfter ? ` Retry after ${retryAfter}s.` : ""}`, { retryable: true, retryAfter });
  if (status >= 500) errorOut("server_error", baseMsg, { retryable: true, retryAfter });
  errorOut("network_error", baseMsg);
}

// Offset-pagination iterator. Zoho Desk list responses carry
// `{ data: [...] }` (no info envelope on most endpoints). Walk by
// incrementing `from` by `limit` until the server returns an empty array
// or a short page (length < limit). The bin layer passes `from`/`limit`
// values from the user's flags (or the defaults below).
export async function* paginate(opts) {
  const baseQuery = { ...(opts.query || {}) };
  const limit = Number(baseQuery.limit || 100);
  let from = Number(baseQuery.from || 0);
  while (true) {
    const query = { ...baseQuery, from, limit };
    const res = await apiRequest({ ...opts, query });
    const items = pickListArray(res);
    for (const item of items) yield item;
    if (items.length < limit) return;
    from += limit;
  }
}

function pickListArray(res) {
  if (!res) return [];
  if (Array.isArray(res)) return res;
  if (typeof res !== "object") return [];
  if (Array.isArray(res.data)) return res.data;
  for (const [k, v] of Object.entries(res)) {
    if (k === "info" || k === "code" || k === "message") continue;
    if (Array.isArray(v)) return v;
  }
  return [];
}
