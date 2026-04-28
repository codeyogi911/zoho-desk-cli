// Time entries (billable/non-billable hours) logged against a ticket.
const BODY_FLAGS = {
  body: { type: "string", description: "Raw JSON body (overrides individual flags)" },
  hours: { type: "string", description: "Hours (e.g. '01:30' or '1.5')" },
  agentId: { type: "string", description: "Agent id" },
  billable: { type: "string", description: "true | false" },
  description: { type: "string", description: "Description / notes" },
  executedTime: { type: "string", description: "ISO 8601 timestamp the work was done" },
};

export default {
  name: "ticket-time-entries",
  actions: {
    list: {
      method: "GET",
      path: "/tickets/:ticketId/timeEntry",
      description: "List time entries on a ticket.",
      flags: {
        ticketId: { type: "string", required: true, description: "Ticket id" },
        from: { type: "string", description: "Offset" },
        limit: { type: "string", description: "Page size" },
      },
    },
    get: {
      method: "GET",
      path: "/tickets/:ticketId/timeEntry/:id",
      description: "Get a single time entry.",
      flags: {
        ticketId: { type: "string", required: true, description: "Ticket id" },
        id: { type: "string", required: true, description: "Time entry id" },
      },
    },
    create: {
      method: "POST",
      path: "/tickets/:ticketId/timeEntry",
      description: "Log a time entry against a ticket.",
      flags: { ticketId: { type: "string", required: true, description: "Ticket id" }, ...BODY_FLAGS },
    },
    update: {
      method: "PATCH",
      path: "/tickets/:ticketId/timeEntry/:id",
      description: "Update a time entry.",
      flags: {
        ticketId: { type: "string", required: true, description: "Ticket id" },
        id: { type: "string", required: true, description: "Time entry id" },
        ...BODY_FLAGS,
      },
    },
    delete: {
      method: "DELETE",
      path: "/tickets/:ticketId/timeEntry/:id",
      description: "Delete a time entry.",
      flags: {
        ticketId: { type: "string", required: true, description: "Ticket id" },
        id: { type: "string", required: true, description: "Time entry id" },
      },
    },
  },
  buildPayload(values) {
    const out = {};
    for (const [k, v] of Object.entries(values)) {
      if (v === undefined) continue;
      if (k === "ticketId" || k === "id" || k === "body" || k === "from" || k === "limit") continue;
      if (k === "billable") out.billable = v === "true";
      else out[k] = v;
    }
    return out;
  },
};
