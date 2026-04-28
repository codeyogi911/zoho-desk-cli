// Support agents (read-only here — agent management is org-admin scope).
export default {
  name: "agents",
  actions: {
    list: {
      method: "GET",
      path: "/agents",
      description: "List agents in the organization.",
      flags: {
        from: { type: "string", description: "Offset" },
        limit: { type: "string", description: "Page size" },
        status: { type: "string", description: "ACTIVE | DISABLED" },
        searchStr: { type: "string", description: "Filter by name/email substring" },
      },
    },
    get: {
      method: "GET",
      path: "/agents/:id",
      description: "Get an agent by id.",
      flags: { id: { type: "string", required: true, description: "Agent id" } },
    },
  },
};
