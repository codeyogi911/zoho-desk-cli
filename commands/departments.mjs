// Support departments.
export default {
  name: "departments",
  actions: {
    list: {
      method: "GET",
      path: "/departments",
      description: "List departments.",
      flags: {
        from: { type: "string", description: "Offset" },
        limit: { type: "string", description: "Page size" },
        isEnabled: { type: "string", description: "true | false" },
      },
    },
    get: {
      method: "GET",
      path: "/departments/:id",
      description: "Get a department.",
      flags: { id: { type: "string", required: true, description: "Department id" } },
    },
  },
};
