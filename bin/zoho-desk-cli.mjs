#!/usr/bin/env node
// zoho-desk-cli — thin dispatcher over the Zoho Desk REST API v1.
//
// Resource definitions live under commands/, shared HTTP and auth machinery
// under lib/. The bin file imports each resource, builds a single REGISTRY,
// dispatches `<resource> <action> [flags]`, and handles --all (offset
// pagination), --json, --dry-run, --verbose, --show-secrets.
import { parseArgs } from "node:util";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { loadEnv } from "../lib/env.mjs";
import { splitGlobal, hasHelp, toParseArgs, checkRequired } from "../lib/args.mjs";
import { output, errorOut } from "../lib/output.mjs";
import { apiRequest, paginate } from "../lib/api.mjs";
import { showRootHelp, showResourceHelp, showActionHelp } from "../lib/help.mjs";
import { pickQueryFlags, stripQueryFlags, pickBrokenFilters, clientFilter } from "../lib/quirks.mjs";

import tickets from "../commands/tickets.mjs";
import ticketComments from "../commands/ticket-comments.mjs";
import ticketThreads from "../commands/ticket-threads.mjs";
import ticketAttachments from "../commands/ticket-attachments.mjs";
import ticketTags from "../commands/ticket-tags.mjs";
import ticketTimeEntries from "../commands/ticket-time-entries.mjs";
import contacts from "../commands/contacts.mjs";
import accounts from "../commands/accounts.mjs";
import agents from "../commands/agents.mjs";
import departments from "../commands/departments.mjs";
import organizations from "../commands/organizations.mjs";
import articles from "../commands/articles.mjs";
import products from "../commands/products.mjs";
import search from "../commands/search.mjs";
import { loginFlags, runLogin } from "../commands/login.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(__dirname, "..");

loadEnv(REPO_ROOT);

const pkg = JSON.parse(readFileSync(join(REPO_ROOT, "package.json"), "utf8"));
const VERSION = pkg.version;

const COMMANDS = [
  tickets, ticketComments, ticketThreads, ticketAttachments, ticketTags, ticketTimeEntries,
  contacts, accounts, agents, departments, organizations, articles, products, search,
];
const REGISTRY = Object.fromEntries(COMMANDS.map((c) => [c.name, c.actions]));
const PAYLOAD_BUILDERS = Object.fromEntries(COMMANDS.map((c) => [c.name, c.buildPayload || (() => ({}))]));

function interpolatePath(template, values) {
  let path = template;
  for (const m of template.matchAll(/:([a-zA-Z_]+)/g)) {
    const k = m[1];
    const v = values[k];
    if (v === undefined) errorOut("validation_error", `Missing path parameter --${k}`);
    path = path.replace(`:${k}`, encodeURIComponent(String(v)));
  }
  return path;
}

function pathParamNames(template) {
  const names = new Set();
  for (const m of template.matchAll(/:([a-zA-Z_]+)/g)) names.add(m[1]);
  return names;
}

async function runResourceAction(resourceArg, actionArg, remaining, global, rest) {
  const def = REGISTRY[resourceArg][actionArg];

  if (hasHelp(rest)) {
    process.stdout.write(showActionHelp(resourceArg, actionArg, REGISTRY));
    return;
  }

  let parsed;
  try {
    parsed = parseArgs({ args: remaining, options: toParseArgs(def.flags), strict: true, allowPositionals: false });
  } catch (err) {
    errorOut("validation_error", err.message);
  }

  const missing = checkRequired(parsed.values, def.flags);
  if (missing.length) errorOut("validation_error", `Missing required flag(s): ${missing.map((m) => `--${m}`).join(", ")}`);

  const path = interpolatePath(def.path, parsed.values);
  const pathParams = pathParamNames(def.path);
  const buildPayload = PAYLOAD_BUILDERS[resourceArg];

  let body;
  if (def.method !== "GET" && def.method !== "DELETE" && !parsed.values.file) {
    if (parsed.values.body) {
      try { body = JSON.parse(parsed.values.body); }
      catch { errorOut("validation_error", "--body must be valid JSON"); }
    } else {
      body = buildPayload(stripQueryFlags(parsed.values, def));
    }
  }

  const brokenFilters = actionArg === "list" ? pickBrokenFilters(parsed.values, def) : {};
  const hasBrokenFilters = Object.keys(brokenFilters).length > 0;
  if (hasBrokenFilters) {
    for (const k of Object.keys(brokenFilters)) parsed.values[k] = undefined;
    if (!global.dry_run) {
      process.stderr.write(
        `note: ${resourceArg}.list filter(s) ${Object.keys(brokenFilters).map((k) => `--${k}`).join(", ")} are silently ignored upstream — fetching full list and filtering client-side.\n`,
      );
    }
  }

  // Offset pagination — Zoho Desk uses ?from=&limit=. Walk by incrementing
  // `from` by `limit` until a short page is returned.
  if ((global.all || hasBrokenFilters) && actionArg === "list") {
    const collected = [];
    const query = {};
    for (const [k, v] of Object.entries(parsed.values)) {
      if (v === undefined) continue;
      if (k === "id" || k === "body") continue;
      if (pathParams.has(k)) continue;
      query[k] = v;
    }
    if (!query.limit) query.limit = "100";
    if (!query.from) query.from = "0";
    for await (const item of paginate({ method: def.method, path, query, version: VERSION, dryRun: !!global.dry_run, verbose: !!global.verbose, showSecrets: !!global.show_secrets })) {
      collected.push(item);
    }
    const filtered = hasBrokenFilters ? clientFilter(collected, brokenFilters) : collected;
    output(filtered, !!global.json);
    return;
  }

  let query;
  if (def.method === "GET" && actionArg !== "get") {
    query = {};
    for (const [k, v] of Object.entries(parsed.values)) {
      if (v === undefined || k === "id") continue;
      if (pathParams.has(k)) continue;
      query[k] = v;
    }
  } else {
    query = pickQueryFlags(parsed.values, def);
  }

  const result = await apiRequest({
    method: def.method,
    path,
    query,
    body,
    file: parsed.values.file,
    idempotencyKey: parsed.values["idempotency-key"],
    ifMatch: parsed.values["if-match"],
    dryRun: !!global.dry_run,
    verbose: !!global.verbose,
    showSecrets: !!global.show_secrets,
    version: VERSION,
  });

  output(result, !!global.json);
}

async function main() {
  const argv = process.argv.slice(2);
  const { global, rest } = splitGlobal(argv);

  if (global.version) { process.stdout.write(VERSION + "\n"); return; }

  const positional = rest.filter((a) => a !== "--help" && a !== "-h");
  if (positional.length === 0) { process.stdout.write(showRootHelp(VERSION, REGISTRY)); return; }

  if (positional[0] === "login") {
    if (hasHelp(rest)) {
      let out = `zoho-desk-cli login\n\nFlags:\n`;
      for (const [name, spec] of Object.entries(loginFlags)) {
        out += `  --${name.padEnd(16)} ${spec.type.padEnd(8)} ${spec.description}\n`;
      }
      process.stdout.write(out);
      return;
    }
    let parsed;
    try { parsed = parseArgs({ args: positional.slice(1), options: toParseArgs(loginFlags), strict: true, allowPositionals: false }); }
    catch (err) { errorOut("validation_error", err.message); }
    await runLogin(parsed.values, !!global.json);
    return;
  }

  const [resourceArg, actionArg, ...remaining] = positional;

  if (!REGISTRY[resourceArg]) {
    const available = Object.keys(REGISTRY).concat(["login"]).join(", ");
    errorOut("validation_error", `Unknown resource: ${resourceArg}. Available: ${available}`);
  }

  if (!actionArg) {
    process.stdout.write(showResourceHelp(resourceArg, REGISTRY));
    return;
  }

  if (!REGISTRY[resourceArg][actionArg]) {
    const available = Object.keys(REGISTRY[resourceArg]).join(", ");
    errorOut("validation_error", `Unknown action: ${actionArg} on ${resourceArg}. Available: ${available}`);
  }

  await runResourceAction(resourceArg, actionArg, remaining, global, rest);
}

main().catch((err) => {
  errorOut("network_error", err.message || String(err));
});
