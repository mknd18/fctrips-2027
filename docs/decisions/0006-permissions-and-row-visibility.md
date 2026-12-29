# ADR-0006: Permissions by role, visibility in the query

- **Status:** Goal accepted in the project brief. Method and table Proposed, needs Mukesh
- **Date:** 2026-12-23
- **Requirements:** SEC-01, SEC-02

**Context.** The brief calls for server-enforced RBAC and row-level visibility. The code has five roles, and only `admin` opens anything. Controllers already hold one ownership check: a person who is not admin may change only content they wrote.

**Options.**

1. List role names on each route, as today. Changing a role means editing many routes.
2. Routes ask for a permission, such as `lead.assign`. One table maps roles to permissions.
3. Editable roles stored in the database. More work, and easier to get wrong.

**Decision.** Option 2, with the table in `apps/api/src/constants/`. A second step adds a filter to the query, such as `{ assigned: user.id }`. A hidden record answers 404.

**Why.** One table is easy for Mukesh to read and approve, and easy to test cell by cell.

**Consequences.** The table in [`../security/security-model.md`](../security/security-model.md) must be answered before any lead route is built. Replace the unused `rolePermissions` map. Clear the 15-minute user cache when a role or block changes.
