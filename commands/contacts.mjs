// Customer contacts.
const BODY_FLAGS = {
  body: { type: "string", description: "Raw JSON body (overrides individual flags)" },
  firstName: { type: "string", description: "First name" },
  lastName: { type: "string", description: "Last name" },
  email: { type: "string", description: "Email address" },
  phone: { type: "string", description: "Phone" },
  mobile: { type: "string", description: "Mobile" },
  accountId: { type: "string", description: "Account id (parent company)" },
  type: { type: "string", description: "Type — 'partner' | 'enduser'" },
  description: { type: "string", description: "Free-form notes" },
};

export default {
  name: "contacts",
  actions: {
    list: {
      method: "GET",
      path: "/contacts",
      description: "List contacts.",
      flags: {
        from: { type: "string", description: "Offset" },
        limit: { type: "string", description: "Page size" },
        sortBy: { type: "string", description: "firstName | lastName | createdTime (prefix - for desc)" },
        viewId: { type: "string", description: "View id" },
        include: { type: "string", description: "Include sub-objects: account,owner" },
      },
    },
    get: {
      method: "GET",
      path: "/contacts/:id",
      description: "Get a contact by id.",
      flags: {
        id: { type: "string", required: true, description: "Contact id" },
        include: { type: "string", description: "Include sub-objects" },
      },
    },
    create: {
      method: "POST",
      path: "/contacts",
      description: "Create a contact.",
      flags: BODY_FLAGS,
    },
    update: {
      method: "PATCH",
      path: "/contacts/:id",
      description: "Update a contact.",
      flags: { id: { type: "string", required: true, description: "Contact id" }, ...BODY_FLAGS },
    },
    delete: {
      method: "DELETE",
      path: "/contacts/:id",
      description: "Delete a contact.",
      flags: { id: { type: "string", required: true, description: "Contact id" } },
    },
    search: {
      method: "GET",
      path: "/contacts/search",
      description: "Search contacts by phone, email, etc.",
      flags: {
        email: { type: "string", description: "Search by email" },
        phone: { type: "string", description: "Search by phone" },
        firstName: { type: "string", description: "Search by first name" },
        lastName: { type: "string", description: "Search by last name" },
        from: { type: "string", description: "Offset" },
        limit: { type: "string", description: "Page size" },
      },
    },
  },
  buildPayload(values) {
    const out = {};
    for (const [k, v] of Object.entries(values)) {
      if (v === undefined) continue;
      if (k === "id" || k === "body" || k === "from" || k === "limit" || k === "sortBy" || k === "viewId" || k === "include") continue;
      out[k] = v;
    }
    return out;
  },
};
