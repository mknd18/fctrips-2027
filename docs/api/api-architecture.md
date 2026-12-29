---
id: DOC-API-ARCH
status: Today verified from code; Target proposed
load_when: [adding or changing an endpoint; calling the API from the website or CRM]
verified: 2026-12-22
---

# API Architecture

Base path `/api/v1`, port 4101. Every route is listed in `endpoints.md`.

## Request path

`app.ts`: CORS → Helmet → compression → cookies → JSON (16 KB) → request log → `public/` files → routes → error handler.

Each router lists its public routes, then calls `router.use(authenticateUser, authorizeRoles(ADMIN))`. **Everything below that line needs an admin**, so order matters. An unknown path under such a router returns 401, not 404.

Response shapes, status codes, paging and versioning: [`api-conventions.md`](api-conventions.md).

Handlers, layers and where code goes: [`../architecture/application-boundaries.md`](../architecture/application-boundaries.md). To add a route, follow [`../../_sop/API/changing-the-api.md`](../../_sop/API/changing-the-api.md).

## Target (proposed)

- Keep `/api/v1` and only add to it. The website depends on it.
- CRM needs: lead list, detail, update, assign, notes; content lists that include drafts; users and roles; image upload.
- Socket.IO runs on the same server and only announces changes. Writes stay on REST.

### Routes the CRM needs

Names are PROPOSED. Access waits for the role decisions in [`../security/security-model.md`](../security/security-model.md).

| Need | Suggested route |
| --- | --- |
| List leads with filters and paging | `GET /lead` |
| Read one lead | `GET /lead/:id` |
| Move status, with the version and a reason | `POST /lead/:id/status` |
| Assign | `PUT /lead/:id/assignee` |
| Add a note | `POST /lead/:id/note` |
| List content of any status | `GET /package/admin`, and the same for blog and destination |
| Users and roles | `GET /user`, `PUT /user/:id/role`, `PUT /user/:id/block` |
| Upload an image | `POST /media` |

`/enquiry` stays the public form. `/lead` is for staff, so the two never share an access rule.
