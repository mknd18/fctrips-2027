# ADR-0009: Swagger UI documents the API

- **Status:** Swagger UI accepted by Mukesh, who asked for it. Off in production is Proposed
- **Date:** 2026-12-24
- **Requirements:** PLT-02

**Context.** The routes were described only in `docs/api/endpoints.md`, without fields or examples. The CRM will need both.

**Options.**

1. Write the whole description by hand. Simple, but it drifts from the code.
2. Put it in comments above each route. Close to the code, but nothing checks it, and it needs one more package.
3. Read request bodies from the Joi schemas, write the rest by hand, and let the tests compare it with the real routes.

**Decision.** Option 3, in `apps/api/src/openapi/`, shown at `/api/docs`. The page is on when `ENV=development`, and otherwise only with `API_DOCS=true`.

**Why.** A changed check shows up by itself, and a forgotten route fails `pnpm test`. The page lists the staff routes, so it stays off on the live server until Mukesh decides otherwise.

**Consequences.** One new package, `swagger-ui-express`, with its types. The usage tracking script that comes with it is blocked in `pnpm-workspace.yaml`. Reply fields and error texts are still written by hand, so review them when a controller changes.
