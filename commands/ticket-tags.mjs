// Tag management for tickets. Zoho Desk India DC rejects the documented
// /tickets/{id}/tags endpoint with 405 — use /associateTag and
// /dissociateTag instead. See knowledge/tag-endpoints.md.
const TAGS_FLAGS = {
  body: { type: "string", description: "Raw JSON body (overrides individual flags)" },
  tags: { type: "string", description: "Comma-separated tag names (e.g. 'Refund,Defect,B2B')" },
};

export default {
  name: "ticket-tags",
  actions: {
    "list-organization-tags": {
      method: "GET",
      path: "/ticketTags",
      description: "List the tags defined for a department. An empty result means the vocabulary is empty — `associate` will then silently link nothing (see knowledge/tag-vocabulary-must-exist.md).",
      flags: {
        departmentId: { type: "string", required: true, description: "Department id — required by the API; omitting it returns 422" },
        from: { type: "string", description: "Offset" },
        limit: { type: "string", description: "Page size" },
        searchStr: { type: "string", description: "Filter by partial name match" },
      },
    },
    list: {
      method: "GET",
      path: "/tickets/:id/tags",
      description: "List tag names attached to a ticket. India-DC quirk: GET on this path works even though POST/DELETE return 405 (see knowledge/india-dc-tag-endpoints.md).",
      flags: {
        id: { type: "string", required: true, description: "Ticket id" },
      },
    },
    associate: {
      method: "POST",
      path: "/tickets/:id/associateTag",
      description: "Add tags to a ticket. Sends {\"tags\":[...]}. Use this — NOT the documented /tickets/{id}/tags (405 on India DC).",
      flags: { id: { type: "string", required: true, description: "Ticket id" }, ...TAGS_FLAGS },
    },
    dissociate: {
      method: "POST",
      path: "/tickets/:id/dissociateTag",
      description: "Remove tags from a ticket.",
      flags: { id: { type: "string", required: true, description: "Ticket id" }, ...TAGS_FLAGS },
    },
  },
  buildPayload(values) {
    if (values.tags) {
      return { tags: String(values.tags).split(",").map((s) => s.trim()).filter(Boolean) };
    }
    return {};
  },
};
