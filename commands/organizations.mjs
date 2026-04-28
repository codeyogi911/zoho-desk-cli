// Organizations the auth token has access to. The list endpoint is the only
// one that does NOT require the orgId header.
const UPDATE_FLAGS = {
  body: { type: "string", description: "Raw JSON body" },
  companyName: { type: "string", description: "Company name" },
  description: { type: "string", description: "Description" },
  phone: { type: "string", description: "Phone" },
  website: { type: "string", description: "Website" },
};

export default {
  name: "organizations",
  actions: {
    list: {
      method: "GET",
      path: "/organizations",
      description: "List organizations the token can access. Only endpoint that doesn't need the orgId header.",
      flags: {},
    },
    get: {
      method: "GET",
      path: "/organizations/:id",
      description: "Get an organization by id.",
      flags: { id: { type: "string", required: true, description: "Organization id" } },
    },
    update: {
      method: "PATCH",
      path: "/organizations/:id",
      description: "Update organization metadata (admin scope).",
      flags: { id: { type: "string", required: true, description: "Organization id" }, ...UPDATE_FLAGS },
    },
  },
  buildPayload(values) {
    const out = {};
    for (const [k, v] of Object.entries(values)) {
      if (v === undefined) continue;
      if (k === "id" || k === "body") continue;
      out[k] = v;
    }
    return out;
  },
};
