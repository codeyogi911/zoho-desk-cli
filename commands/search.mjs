// Cross-module search. Supports a single search across tickets, contacts,
// accounts, articles, products, and tasks.
export default {
  name: "search",
  actions: {
    search: {
      method: "GET",
      path: "/search",
      description: "Run a search across modules. Pass --module Tickets|Contacts|Accounts|Articles|Products|Tasks and --searchStr.",
      flags: {
        module: { type: "string", description: "Module: Tickets | Contacts | Accounts | Articles | Products | Tasks" },
        searchStr: { type: "string", description: "Search string (required by Zoho on most modules)" },
        from: { type: "string", description: "Offset" },
        limit: { type: "string", description: "Page size" },
        _all: { type: "string", description: "true to search all modules" },
      },
    },
  },
};
