#!/usr/bin/env node
// Generate offline markdown API reference from Zoho's OFFICIAL OpenAPI spec.
//
//   node tools/fetch-api-docs.mjs [--out docs/api] [--ref master]
//
// Why this exists: Zoho publishes no markdown API docs. The rendered reference at
// desk.zoho.com/DeskAPIDocument is a single ~9.5 MB server-rendered page — fetchable,
// but useless to grep and impossible to cite a line of. The machine-readable spec at
// github.com/zoho/zohodesk-oas IS official and versioned, so we render it ourselves.
//
// The generated tree is the citable source of truth for this CLI's behaviour. When a
// command disagrees with it, the command is wrong (see AGENTS.md).
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const REPO = "zoho/zohodesk-oas";
const args = process.argv.slice(2);
const flag = (name, dflt) => { const i = args.indexOf(`--${name}`); return i === -1 ? dflt : args[i + 1]; };
const OUT = flag("out", "docs/api");
const REF = flag("ref", "master");

const raw = (p) => `https://raw.githubusercontent.com/${REPO}/${REF}/${p}`;

async function getJSON(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${r.status} ${r.statusText} — ${url}`);
  return r.json();
}

// Resolve a local $ref within one spec document. Cross-file refs (./Common.json#/...)
// are reported by name rather than inlined — enough to cite, and it keeps this honest
// about what it did not resolve.
function resolve(doc, ref) {
  if (!ref) return null;
  if (!ref.startsWith("#/")) return { external: ref };
  let node = doc;
  for (const part of ref.slice(2).split("/")) {
    node = node?.[part];
    if (node === undefined) return null;
  }
  return node;
}

function typeOf(schema) {
  if (!schema) return "—";
  const t = schema.type;
  if (Array.isArray(t)) {
    const real = t.filter((x) => x !== "null");
    return (real.length ? real.join("\\|") : "null") + (t.includes("null") ? " (nullable)" : "");
  }
  return t || (schema.$ref ? "$ref" : "—");
}

function propTable(doc, schema, depth = 0) {
  if (!schema) return "";
  // Flatten allOf so composed request bodies list their real fields.
  let props = { ...(schema.properties || {}) };
  let additional = schema.additionalProperties;
  for (const part of schema.allOf || []) {
    const sub = part.$ref ? resolve(doc, part.$ref) : part;
    if (sub && !sub.external) {
      Object.assign(props, sub.properties || {});
      if (sub.additionalProperties !== undefined) additional = sub.additionalProperties;
    }
  }
  if (!Object.keys(props).length) return "";

  const required = new Set(schema.required || []);
  const lines = ["| field | type | required | notes |", "|---|---|---|---|"];
  for (const [k, v] of Object.entries(props)) {
    const notes = [];
    if (v.description) notes.push(String(v.description).replace(/\s+/g, " ").replace(/\|/g, "\\|").slice(0, 160));
    if (v.maxLength !== undefined) notes.push(`maxLength ${v.maxLength}`);
    if (v.enum) notes.push(`enum: ${v.enum.slice(0, 8).join(", ")}`);
    lines.push(`| \`${k}\` | ${typeOf(v)} | ${required.has(k) ? "**yes**" : "no"} | ${notes.join("; ") || "—"} |`);
  }
  let out = lines.join("\n");
  if (additional === false) {
    out += "\n\n> `additionalProperties: false` — **any unknown key fails the whole request** " +
           "with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.";
  }
  return out;
}

function renderOperation(doc, path, method, op) {
  const out = [`### ${method.toUpperCase()} \`${path}\``, ""];
  if (op.summary) out.push(`**${op.summary}**`, "");
  if (op.description) out.push(String(op.description).replace(/\s+/g, " "), "");

  const params = (op.parameters || []).map((p) => (p.$ref ? { ...resolve(doc, p.$ref), _ref: p.$ref } : p)).filter(Boolean);
  const usable = params.filter((p) => p.name);
  if (usable.length) {
    out.push("**Parameters**", "", "| name | in | required | notes |", "|---|---|---|---|");
    for (const p of usable) {
      const d = (p.description || "").replace(/\s+/g, " ").replace(/\|/g, "\\|").slice(0, 140);
      out.push(`| \`${p.name}\` | ${p.in || "—"} | ${p.required ? "**yes**" : "no"} | ${d || "—"} |`);
    }
    const unresolved = params.filter((p) => !p.name).length;
    if (unresolved) out.push(`| _(${unresolved} cross-file ref not inlined)_ | | | |`);
    out.push("");
  }

  let rb = op.requestBody;
  if (rb?.$ref) rb = resolve(doc, rb.$ref);
  const media = rb?.content?.["application/json"];
  if (media) {
    let schema = media.schema;
    if (schema?.$ref) schema = resolve(doc, schema.$ref);
    if (schema?.oneOf) {
      out.push("**Request body** — one of:", "");
      for (const variant of schema.oneOf) {
        const name = variant.$ref?.split("/").pop() || "variant";
        const sub = variant.$ref ? resolve(doc, variant.$ref) : variant;
        out.push(`<details><summary><code>${name}</code></summary>`, "");
        out.push(propTable(doc, sub) || "_(no inline properties)_", "");
        out.push("</details>", "");
      }
    } else {
      const t = propTable(doc, schema);
      if (t) out.push("**Request body**", "", t, "");
    }
  }
  return out.join("\n");
}

const main = async () => {
  console.error(`fetching ${REPO}@${REF} …`);
  const tree = await getJSON(`https://api.github.com/repos/${REPO}/git/trees/${REF}?recursive=1`);
  const specs = tree.tree.map((t) => t.path).filter((p) => /^v1\.0\/.+\.json$/.test(p));
  if (!specs.length) throw new Error("no v1.0/*.json found — has the repo layout changed?");

  await mkdir(OUT, { recursive: true });
  const index = [
    "# Zoho Desk API — offline reference",
    "",
    `Generated by \`tools/fetch-api-docs.mjs\` from the official OpenAPI spec:`,
    `[\`${REPO}\`](https://github.com/${REPO}) @ \`${REF}\`.`,
    "",
    "**This is the citable source of truth for this CLI.** Where a command disagrees with",
    "it, the command is wrong — fix the command (see `AGENTS.md`).",
    "",
    "Zoho publishes no markdown docs. The rendered reference at",
    "<https://desk.zoho.com/DeskAPIDocument> is one ~9.5 MB server-rendered page; it does",
    "contain the full prose, so for anything not captured here:",
    "",
    "```",
    "curl -sL https://desk.zoho.com/DeskAPIDocument -o /tmp/desk.html && grep -o '.\\{400\\}isPublic.\\{400\\}' /tmp/desk.html",
    "```",
    "",
    "Regenerate with `npm run docs:api`. Do not hand-edit files in this directory.",
    "",
    "| resource | endpoints |",
    "|---|---|",
  ];

  let total = 0;
  for (const spec of specs.sort()) {
    const name = spec.replace(/^v1\.0\//, "").replace(/\.json$/, "");
    let doc;
    try { doc = await getJSON(raw(spec)); } catch (e) { console.error(`  skip ${name}: ${e.message}`); continue; }
    const paths = Object.entries(doc.paths || {});
    if (!paths.length) continue;

    const body = [`# ${name}`, "", `Source: [\`${spec}\`](https://github.com/${REPO}/blob/${REF}/${spec}) @ \`${REF}\``, ""];
    let n = 0;
    for (const [p, ops] of paths) {
      for (const [method, op] of Object.entries(ops)) {
        if (!["get", "post", "patch", "put", "delete"].includes(method)) continue;
        body.push(renderOperation(doc, p, method, op), "");
        n++; total++;
      }
    }
    await writeFile(join(OUT, `${name}.md`), body.join("\n"));
    index.push(`| [${name}](${name}.md) | ${n} |`);
  }

  await writeFile(join(OUT, "README.md"), index.join("\n") + "\n");
  console.error(`wrote ${specs.length} files, ${total} endpoints → ${OUT}/`);
};

main().catch((e) => { console.error(String(e.message || e)); process.exit(1); });
