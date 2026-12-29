# ADR-0002: Only the API reaches data and enforces rules

- **Status:** Accepted by Mukesh, in the project brief
- **Date:** 2026-12-23
- **Requirements:** PLT-02, SEC-01

**Context.** Next.js can open a database directly from server code. Two apps doing so would each need the same rules.

**Options.** Each app reads the database. A shared data package. One API.

**Decision.** The website and CRM use REST `/api/v1`. Only `apps/api` opens MongoDB, Redis and the queue, and it is the final check for validation, permissions and status moves.

**Why.** The brief names the API as the place for "central business rules and authorization" and forbids rules that depend on the frontend. The code already works this way.

**Consequences.** Every CRM screen needs an API route first. The website fails softly or shows errors when the API is down. API types are copied by hand into `apps/website/types/`.
