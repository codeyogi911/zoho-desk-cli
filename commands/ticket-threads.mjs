// Email threads on a ticket. `get-content` retrieves the full HTML body of
// a thread (the list endpoint returns metadata + summary only).
const REPLY_FLAGS = {
  body: { type: "string", description: "Raw JSON body (overrides individual flags)" },
  channel: { type: "string", description: "Reply channel — usually 'EMAIL'" },
  contentType: { type: "string", description: "html (default) | plainText" },
  content: { type: "string", description: "Reply body" },
  fromEmailAddress: { type: "string", description: "From address (must be a verified support address)" },
  to: { type: "string", description: "Comma-separated recipient addresses" },
  cc: { type: "string", description: "Comma-separated cc addresses" },
  bcc: { type: "string", description: "Comma-separated bcc addresses" },
};

export default {
  name: "ticket-threads",
  actions: {
    list: {
      method: "GET",
      path: "/tickets/:ticketId/threads",
      description: "List threads on a ticket.",
      flags: {
        ticketId: { type: "string", required: true, description: "Ticket id" },
        from: { type: "string", description: "Offset" },
        limit: { type: "string", description: "Page size" },
        include: { type: "string", description: "Include: plainText | attachments | assignee | summary" },
      },
    },
    get: {
      method: "GET",
      path: "/tickets/:ticketId/threads/:id",
      description: "Get thread metadata.",
      flags: {
        ticketId: { type: "string", required: true, description: "Ticket id" },
        id: { type: "string", required: true, description: "Thread id" },
        include: { type: "string", description: "Include: plainText | attachments | assignee | summary" },
      },
    },
    "get-content": {
      method: "GET",
      path: "/tickets/:ticketId/threads/:id/content",
      description: "Fetch the full content (HTML body) of a thread.",
      flags: {
        ticketId: { type: "string", required: true, description: "Ticket id" },
        id: { type: "string", required: true, description: "Thread id" },
      },
    },
    latest: {
      method: "GET",
      path: "/tickets/:ticketId/latestThread",
      description: "Fetch the latest thread on a ticket.",
      flags: { ticketId: { type: "string", required: true, description: "Ticket id" } },
    },
    "create-reply": {
      method: "POST",
      path: "/tickets/:ticketId/sendReply",
      description: "Send an email reply on a ticket.",
      flags: { ticketId: { type: "string", required: true, description: "Ticket id" }, ...REPLY_FLAGS },
    },
    "create-draft": {
      method: "POST",
      path: "/tickets/:ticketId/draftReply",
      description: "Save a draft reply (no send).",
      flags: { ticketId: { type: "string", required: true, description: "Ticket id" }, ...REPLY_FLAGS },
    },
    "update-draft": {
      method: "PATCH",
      path: "/tickets/:ticketId/draftReply/:id",
      description: "Update an existing draft reply in place (no send). Use this instead of deleting and recreating a draft.",
      flags: {
        ticketId: { type: "string", required: true, description: "Ticket id" },
        id: { type: "string", required: true, description: "Draft thread id" },
        ...REPLY_FLAGS,
      },
    },
  },
  buildPayload(values) {
    const out = {};
    for (const [k, v] of Object.entries(values)) {
      if (v === undefined) continue;
      if (k === "ticketId" || k === "id" || k === "body" || k === "from" || k === "limit" || k === "include") continue;
      // to/cc/bcc are COMMA-SEPARATED STRINGS, not arrays. The OAS types `to` as
      // ["string","null"] with a comma-separated pattern; sending an array gets
      // "The value passed for field '/to' does not match the allowed values."
      // See knowledge/reply-recipients-are-strings.md.
      if (k === "to" || k === "cc" || k === "bcc") {
        out[k] = String(v).split(",").map((s) => s.trim()).filter(Boolean).join(",");
      } else {
        out[k] = v;
      }
    }
    if (out.channel === undefined) out.channel = "EMAIL";
    return out;
  },
};
