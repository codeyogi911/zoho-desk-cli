// Products configured in the help center.
export default {
  name: "products",
  actions: {
    list: {
      method: "GET",
      path: "/products",
      description: "List products.",
      flags: {
        from: { type: "string", description: "Offset" },
        limit: { type: "string", description: "Page size" },
      },
    },
    get: {
      method: "GET",
      path: "/products/:id",
      description: "Get a product by id.",
      flags: { id: { type: "string", required: true, description: "Product id" } },
    },
  },
};
