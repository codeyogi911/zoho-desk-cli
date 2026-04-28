// Knowledge Base articles.
const BODY_FLAGS = {
  body: { type: "string", description: "Raw JSON body (overrides individual flags)" },
  title: { type: "string", description: "Article title" },
  answer: { type: "string", description: "Article body (HTML)" },
  permission: { type: "string", description: "ALL | REGISTERED | AGENTS — visibility scope" },
  status: { type: "string", description: "Published | Draft" },
  categoryId: { type: "string", description: "Category id" },
  rootCategoryId: { type: "string", description: "Root category id" },
  summary: { type: "string", description: "Short summary" },
  tags: { type: "string", description: "Comma-separated tags" },
};

export default {
  name: "articles",
  actions: {
    list: {
      method: "GET",
      path: "/articles",
      description: "List KB articles.",
      flags: {
        from: { type: "string", description: "Offset" },
        limit: { type: "string", description: "Page size" },
        category: { type: "string", description: "Category id filter" },
        permission: { type: "string", description: "ALL | REGISTERED | AGENTS" },
        status: { type: "string", description: "Published | Draft" },
        sortBy: { type: "string", description: "createdTime | modifiedTime | rating (prefix - for desc)" },
      },
    },
    get: {
      method: "GET",
      path: "/articles/:id",
      description: "Get an article by id.",
      flags: { id: { type: "string", required: true, description: "Article id" } },
    },
    create: {
      method: "POST",
      path: "/articles",
      description: "Create an article.",
      flags: BODY_FLAGS,
    },
    update: {
      method: "PATCH",
      path: "/articles/:id",
      description: "Update an article.",
      flags: { id: { type: "string", required: true, description: "Article id" }, ...BODY_FLAGS },
    },
    delete: {
      method: "DELETE",
      path: "/articles/:id",
      description: "Delete an article.",
      flags: { id: { type: "string", required: true, description: "Article id" } },
    },
  },
  buildPayload(values) {
    const out = {};
    for (const [k, v] of Object.entries(values)) {
      if (v === undefined) continue;
      if (k === "id" || k === "body" || k === "from" || k === "limit" || k === "category" || k === "sortBy") continue;
      if (k === "tags") out.tags = String(v).split(",").map((s) => s.trim()).filter(Boolean);
      else out[k] = v;
    }
    return out;
  },
};
