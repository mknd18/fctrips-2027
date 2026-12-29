---
id: DOC-ARCH-SYSTEM
status: Today verified from code; Target planned
load_when: [first look at the system; choosing where work belongs]
verified: 2026-12-22
---

# System Architecture

FCTRIPS (First Choice Trips) sells leisure, trade fair and MICE travel. The platform is a public website, a REST API and a planned CRM+CMS for staff.

## Today

```text
Visitor browser
  ├─ fctrips.com ─ Nginx ─ Next.js website :4100
  │                          │ REST, server-side (axios)
  │                          ▼
  │                        Express API :4101 (api.fctrips.com)
  │                          ├─ MongoDB  content, users, leads, logs
  │                          ├─ Redis    refresh tokens, BullMQ queue
  │                          └─ email worker (same process) ─ Gmail
  └─ direct: ipapi.co, OpenStreetMap Nominatim, Google Tag Manager
```

| Part | Version installed | Source |
| --- | --- | --- |
| Website | Next.js 16.5.3, React 19.3.1, Tailwind 4 | `pnpm-lock.yaml` |
| API | Express 5.1.0, TypeScript, CommonJS | `pnpm-lock.yaml` |
| Database | MongoDB through Mongoose 9.13.6 | `apps/api/src/config/db.ts` |
| Queue | BullMQ 6.9.0, ioredis 5.11.1 | `apps/api/src/queues/` |
| API docs | Swagger UI (`swagger-ui-express` 5.0.1) at `/api/docs`, off in production. ADR-0009 | `apps/api/src/openapi/` |
| Validation | Joi 17 (API), Zod 4 (website) | `apps/api/src/dto/`, `apps/website/schemas/` |

The apps are one pnpm workspace with one lockfile. Do not update `@types/express-serve-static-core` past 5.0.x without a type check: from 5.1 a URL parameter can be a list, and the API then does not start.

`apps/crm` is an empty folder. Not in the repository: CRM code, Socket.IO, a separate worker app, `packages/`, automated tests.

### Connections

| From → to | How | Source |
| --- | --- | --- |
| Website → API | REST over `API_HOST`, from server code and server actions | `apps/website/lib/`, `apps/website/app/actions/` |
| API → MongoDB | `DATABASE_URL`, pool 2 to 10 | `apps/api/src/config/db.ts` |
| API → Redis | `REDIS_HOST/PORT/PASSWORD/DB`, one shared client | `apps/api/src/config/redis.ts` |
| Worker → Gmail | Nodemailer, `USER_EMAIL` + `APP_PASSWORD` | `apps/api/src/services/email.service.ts` |
| Browser → ipapi.co, Nominatim | visitor location for forms | `apps/website/components/package/QuickEnquiryForm.tsx`, `components/contact/ContactForm.tsx` |
| Browser → Google | Tag Manager | `apps/website/components/GoogleTagManager.tsx` |

Startup order is MongoDB, Redis, email worker, email queue, HTTP (`apps/api/src/server.ts`). A MongoDB failure exits the process.

## Target

```text
fctrips.com ─ Next.js 16 website ─┐
                                  ├─ Express 5 REST /api/v1 + Socket.IO
CRM+CMS ───── Next.js 16 CRM ─────┘        ├─ MongoDB
                                           └─ Redis 7 + BullMQ 6 workers
```

The stack is Mukesh's decision. On 2026-12-22 Mukesh chose MongoDB for the database, replacing the earlier PostgreSQL 18 plan. The connections inside it are (proposed): both apps use only the API, and Socket.IO serves the CRM (for example new-lead alerts).

## Gap

| Area | Today | Target |
| --- | --- | --- |
| Website | Next.js 16.5 | reached |
| CRM | none; confirmed as a new build | Next.js 16 in `apps/crm` |
| API framework | Express 5 | unchanged |
| Realtime | none | Socket.IO |
| Database | MongoDB, server version unknown | MongoDB stays; planned changes in `docs/database/` |
| Queue | BullMQ 6, worker inside the API | BullMQ 6 |
| Redis | server version unknown | Redis 7 |
| Leads | create only | list, assign, notes, status |
| Trade fairs | packages at `/package/[slug]`, none published yet | the same, edited in the CRM |
| Permissions | `admin` or nothing | Roles with permissions, and row-level visibility. ADR-0006 |
| Audit | `logs` array on a lead, never written | Every staff change recorded. ADR-0007 |
| Edits | Last write wins | Version check, 409 on conflict. ADR-0005 |
| Status moves | Any value can be stored, no code moves one | Transition tables in the API. `docs/domain/state-machines.md` |

Failure handling, logging, health and scaling: [`reliability.md`](reliability.md). Why the main choices were made: [`../decisions/README.md`](../decisions/README.md).
