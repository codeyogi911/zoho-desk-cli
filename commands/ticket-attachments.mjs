// File attachments on a ticket. The upload action takes --file <path> and
// posts multipart/form-data; the binary download is via download (returns
// raw response).
export default {
  name: "ticket-attachments",
  actions: {
    list: {
      method: "GET",
      path: "/tickets/:ticketId/attachments",
      description: "List attachments on a ticket.",
      flags: {
        ticketId: { type: "string", required: true, description: "Ticket id" },
        from: { type: "string", description: "Offset" },
        limit: { type: "string", description: "Page size" },
      },
    },
    upload: {
      method: "POST",
      path: "/tickets/:ticketId/attachments",
      description: "Upload an attachment via multipart/form-data.",
      flags: {
        ticketId: { type: "string", required: true, description: "Ticket id" },
        file: { type: "string", required: true, description: "Path to file to upload" },
      },
    },
    delete: {
      method: "DELETE",
      path: "/tickets/:ticketId/attachments/:id",
      description: "Delete an attachment.",
      flags: {
        ticketId: { type: "string", required: true, description: "Ticket id" },
        id: { type: "string", required: true, description: "Attachment id" },
      },
    },
  },
};
