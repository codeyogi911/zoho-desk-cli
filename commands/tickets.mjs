// Zoho Desk tickets — the core resource. Cases module on India DC.
//
// Status-change endpoints (markAsRead/Unread/Spam, closeMany) are exposed
// as their own actions. Sub-resources (comments, threads, attachments,
// time-entries, tags) live in their own command files.
import { errorOut } from "../lib/output.mjs";

const LIST_FLAGS = {
  from: { type: "string", description: "Offset (default 0)" },
  limit: { type: "string", description: "Page size (default 100, max 100)" },
  status: { type: "string", description: "Filter: Open | Closed | On Hold | Escalated" },
  assignee: { type: "string", description: "Filter: assigneeId" },
  departmentId: { type: "string", description: "Filter: departmentId" },
  channel: { type: "string", description: "Filter: channel name (e.g. Email, Web)" },
  priority: { type: "string", description: "Filter: priority" },
  sortBy: { type: "string", description: "Sort: createdTime | modifiedTime | priority | dueDate (prefix - for desc)" },
  include: { type: "string", description: "Include sub-objects: contacts,assignee,departments,team,isRead" },
  viewId: { type: "string", description: "View id" },
};

const BODY_FLAGS = {
  body: { type: "string", description: "Raw JSON body (overrides individual flags)" },
  subject: { type: "string", description: "Ticket subject" },
  description: { type: "string", description: "Ticket description (HTML)" },
  contactId: { type: "string", description: "Contact id" },
  departmentId: { type: "string", description: "Department id" },
  status: { type: "string", description: "Status (Open, Closed, On Hold, Escalated, ...)" },
  priority: { type: "string", description: "Priority (Low, Medium, High, ...)" },
  category: { type: "string", description: "Category" },
  channel: { type: "string", description: "Channel" },
  assigneeId: { type: "string", description: "Assignee id" },
  email: { type: "string", description: "Contact email (used when no contactId is set)" },
  phone: { type: "string", description: "Contact phone" },
  cf: {
    type: "string",
    description:
      "Custom fields as a JSON object, e.g. '{\"cf_ai_intent\":\"refund\"}'. Sent under the " +
      "top-level key \"cf\" — NOT \"customFields\" (Ticket is a documented exception to the " +
      "customFields convention used by most other Desk resources). See " +
      "knowledge/ticket-custom-fields-key.md.",
  },
};

export default {
  name: "tickets",
  actions: {
    list: {
      method: "GET",
      path: "/tickets",
      description: "List tickets. Pass --all to walk pages.",
      flags: LIST_FLAGS,
    },
    get: {
      method: "GET",
      path: "/tickets/:id",
      description: "Fetch a single ticket by id.",
      flags: {
        id: { type: "string", required: true, description: "Ticket id" },
        include: { type: "string", description: "Include sub-objects: contacts,assignee,departments,team,products,skills" },
      },
    },
    create: {
      method: "POST",
      path: "/tickets",
      description: "Create a ticket.",
      flags: BODY_FLAGS,
    },
    update: {
      method: "PATCH",
      path: "/tickets/:id",
      description: "Update a ticket (partial update).",
      flags: { id: { type: "string", required: true, description: "Ticket id" }, ...BODY_FLAGS },
    },
    "list-archived": {
      method: "GET",
      path: "/tickets/archived",
      description: "List archived tickets.",
      flags: LIST_FLAGS,
    },
    "associated-tickets": {
      method: "GET",
      path: "/tickets/:id/associatedTickets",
      description: "List tickets associated with this ticket.",
      flags: { id: { type: "string", required: true, description: "Ticket id" } },
    },
    history: {
      method: "GET",
      path: "/tickets/:id/history",
      description: "Get ticket history (audit trail).",
      flags: { id: { type: "string", required: true, description: "Ticket id" }, from: { type: "string", description: "Offset" }, limit: { type: "string", description: "Page size" } },
    },
    metrics: {
      method: "GET",
      path: "/tickets/:id/metrics",
      description: "Get ticket metrics (response/resolution times, reopen counts).",
      flags: { id: { type: "string", required: true, description: "Ticket id" } },
    },
    "mark-read": {
      method: "POST",
      path: "/tickets/:id/markAsRead",
      description: "Mark a ticket as read.",
      flags: { id: { type: "string", required: true, description: "Ticket id" } },
    },
    "mark-unread": {
      method: "POST",
      path: "/tickets/:id/markAsUnread",
      description: "Mark a ticket as unread.",
      flags: { id: { type: "string", required: true, description: "Ticket id" } },
    },
    "mark-spam": {
      method: "POST",
      path: "/tickets/:id/markAsSpam",
      description: "Mark a ticket as spam (also accepts --contactSpam to mark the contact too).",
      flags: {
        id: { type: "string", required: true, description: "Ticket id" },
        body: { type: "string", description: "Raw JSON body" },
        isSpam: { type: "string", description: "true | false" },
        contactSpam: { type: "string", description: "true | false — mark the requester as spam too" },
      },
    },
    "close-many": {
      method: "POST",
      path: "/tickets/closeMany",
      description: "Close multiple tickets in one call. Pass --ids \"id1,id2,id3\" or --body.",
      flags: {
        body: { type: "string", description: "Raw JSON body, e.g. {\"ids\":[\"a\",\"b\"]}" },
        ids: { type: "string", description: "Comma-separated ticket ids" },
      },
    },
    "suggest-articles": {
      method: "POST",
      path: "/tickets/:id/suggestArticles",
      description: "Get suggested KB articles for a ticket.",
      flags: { id: { type: "string", required: true, description: "Ticket id" } },
    },
  },
  buildPayload(values) {
    const out = {};
    const skipKeys = new Set([
      "id", "body", "from", "limit", "include", "sortBy", "viewId",
      "ids", "isSpam", "contactSpam", "cf",
    ]);
    for (const [k, v] of Object.entries(values)) {
      if (v === undefined) continue;
      if (skipKeys.has(k)) continue;
      out[k] = v;
    }
    if (values.cf !== undefined) {
      try { out.cf = JSON.parse(values.cf); }
      catch { errorOut("validation_error", "--cf must be valid JSON"); }
    }
    if (values.contactId === undefined && (values.email || values.phone)) {
      out.contact = {};
      if (values.email) out.contact.email = values.email;
      if (values.phone) out.contact.phone = values.phone;
      delete out.email;
      delete out.phone;
    }
    if (values.ids) {
      out.ids = String(values.ids).split(",").map((s) => s.trim()).filter(Boolean);
    }
    if (values.isSpam !== undefined) out.isSpam = values.isSpam === "true";
    if (values.contactSpam !== undefined) out.contactSpam = values.contactSpam === "true";
    return out;
  },
};
