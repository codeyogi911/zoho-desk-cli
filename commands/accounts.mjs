// Accounts (parent companies of contacts).
const BODY_FLAGS = {
  body: { type: "string", description: "Raw JSON body (overrides individual flags)" },
  accountName: { type: "string", description: "Account name" },
  email: { type: "string", description: "Account email" },
  phone: { type: "string", description: "Account phone" },
  website: { type: "string", description: "Account website" },
  industry: { type: "string", description: "Industry" },
  description: { type: "string", description: "Free-form notes" },
};

export default {
  name: "accounts",
  actions: {
    list: {
      method: "GET",
      path: "/accounts",
      description: "List accounts.",
      flags: {
        from: { type: "string", description: "Offset" },
        limit: { type: "string", description: "Page size" },
        sortBy: { type: "string", description: "accountName | createdTime (prefix - for desc)" },
        viewId: { type: "string", description: "View id" },
      },
    },
    get: {
      method: "GET",
      path: "/accounts/:id",
      description: "Get an account by id.",
      flags: { id: { type: "string", required: true, description: "Account id" } },
    },
    create: {
      method: "POST",
      path: "/accounts",
      description: "Create an account.",
      flags: BODY_FLAGS,
    },
    update: {
      method: "PATCH",
      path: "/accounts/:id",
      description: "Update an account.",
      flags: { id: { type: "string", required: true, description: "Account id" }, ...BODY_FLAGS },
    },
    delete: {
      method: "DELETE",
      path: "/accounts/:id",
      description: "Delete an account.",
      flags: { id: { type: "string", required: true, description: "Account id" } },
    },
  },
  buildPayload(values) {
    const out = {};
    for (const [k, v] of Object.entries(values)) {
      if (v === undefined) continue;
      if (k === "id" || k === "body" || k === "from" || k === "limit" || k === "sortBy" || k === "viewId") continue;
      out[k] = v;
    }
    return out;
  },
};
