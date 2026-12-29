---
id: DOC-ARCH-BOUNDARIES
status: Today verified from code; Target proposed
load_when: [adding a file or module; deciding which app owns a rule]
verified: 2026-12-22
---

# Application Boundaries

## Today

| Path | Owns | Must not |
| --- | --- | --- |
| `apps/website` | Pages, SEO, forms, static marketing content | Reach MongoDB or Redis; it only calls the API |
| `apps/api` | Data, validation, login, email | Render pages |

There is no shared package. The website keeps its own copies of API types in `apps/website/types/`, so an API response change needs a matching edit there.

### Layers inside the API

`route → controller → Mongoose model`. Controllers hold validation calls, queries, authorization checks and response mapping. There is no domain or repository layer.

| Folder in `apps/api/src/` | Holds |
| --- | --- |
| `routes/v1/` | Paths and auth middleware. Mounted in `v1.routes.ts` |
| `controllers/` | Request handling and queries |
| `dto/` | Joi schemas and response types. Login schemas are in `services/validation.service.ts` |
| `models/` | Mongoose schemas, slug and publish hooks |
| `middlewares/` | Auth, error handler |
| `services/` | JWT and Redis tokens, email, Joi helper |
| `queues/` | Email queue and worker |
| `constants/application.ts` | All enums, page limits, log event names |

`dist/` is build output. Never edit it.

### Unused API code

Do not build on these without checking first:

- `controllers/enquiry.controller.ts` is fully commented out, and `models/enquiry.model.ts` is an older design. **Live enquiries use `lead.model.ts`.**
- `constants/lead.constants.ts` has different statuses from the live `ELeadStatus`.
- `models/newsletter.model.ts`, `models/tradefair.model.ts` and `routes/v1/user.routes.ts` are empty.
- `middlewares/mongoSanitize.middleware.ts` is not mounted.

### Where website content lives

| Content | Source |
| --- | --- |
| Blog, package detail pages | API |
| Home "popular packages", destinations | hardcoded in `components/home/` |
| Trade fairs | packages in the API with category `tradefair` |
| Gallery | `constants/gallery.ts` |
| Company details | `apps/website/app.config.ts`; the API has its own older copy in `src/config/config.ts` |

## Target (proposed)

```text
apps/website   public site, UI only
apps/crm       staff CRM+CMS, UI only
apps/api       the only app that reaches MongoDB, Redis and email, and hosts the worker
```

1. Business rules live in the API. The website and CRM may validate for convenience, never as the only check.
2. The website and CRM never import from each other.
3. Split the API as `route → controller → service → repository` when a module is next changed for the CRM. Keep Mongoose calls in repositories.
4. Add `packages/contracts` (shared types and enums) only when the CRM starts. A `packages/domain` folder is not needed yet. Neither exists today, and `apps/crm` is an empty folder.
