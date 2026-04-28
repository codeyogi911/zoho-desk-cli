// Comments on a ticket. Internal notes (visibility=internal) or public
// (visibility=public). Always plain or html via contentType.
//
// Important: Zoho Desk's default `contentType` is `html`, which collapses
// newlines into a single visible blob. Pass `contentType=plainText` for
// a normal multi-line note.
const BODY_FLAGS = {
  body: { type: "string", description: "Raw JSON body (overrides individual flags)" },
  content: { type: "string", description: "Comment text" },
  contentType: { type: "string", description: "html (default) | plainText" },
  visibility: { type: "string", description: "public | internal" },
};

export default {
  name: "ticket-comments",
  actions: {
    list: {
      method: "GET",
      path: "/tickets/:ticketId/comments",
      description: "List comments on a ticket.",
      flags: {
        ticketId: { type: "string", required: true, description: "Ticket id" },
        from: { type: "string", description: "Offset" },
        limit: { type: "string", description: "Page size" },
        sortBy: { type: "string", description: "createdTime | -createdTime" },
        include: { type: "string", description: "Include sub-objects: mentions" },
      },
    },
    get: {
      method: "GET",
      path: "/tickets/:ticketId/comments/:id",
      description: "Get a single comment.",
      flags: {
        ticketId: { type: "string", required: true, description: "Ticket id" },
        id: { type: "string", required: true, description: "Comment id" },
        include: { type: "string", description: "Include sub-objects" },
      },
    },
    create: {
      method: "POST",
      path: "/tickets/:ticketId/comments",
      description: "Add a comment. Default contentType is 'html' — pass --contentType plainText for newline-preserving text.",
      flags: { ticketId: { type: "string", required: true, description: "Ticket id" }, ...BODY_FLAGS },
    },
    update: {
      method: "PATCH",
      path: "/tickets/:ticketId/comments/:id",
      description: "Update a comment.",
      flags: {
        ticketId: { type: "string", required: true, description: "Ticket id" },
        id: { type: "string", required: true, description: "Comment id" },
        ...BODY_FLAGS,
      },
    },
    delete: {
      method: "DELETE",
      path: "/tickets/:ticketId/comments/:id",
      description: "Delete a comment.",
      flags: {
        ticketId: { type: "string", required: true, description: "Ticket id" },
        id: { type: "string", required: true, description: "Comment id" },
      },
    },
  },
  buildPayload(values) {
    const out = {};
    for (const [k, v] of Object.entries(values)) {
      if (v === undefined) continue;
      if (k === "ticketId" || k === "id" || k === "body" || k === "from" || k === "limit" || k === "sortBy" || k === "include") continue;
      out[k] = v;
    }
    return out;
  },
};
