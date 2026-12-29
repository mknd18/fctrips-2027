# API: `apps/api`

Fixes that are here but not live: [`../../docs/pending-changes.md`](../../docs/pending-changes.md).

Express 5, TypeScript compiled to CommonJS, Mongoose 9, Joi, BullMQ 6, Winston. Use pnpm, never npm: run commands in this folder, or `pnpm dev:api` in the main folder. Mongoose 9 hooks have no `next()`: return, or throw to stop the save.

| Command | Use |
| --- | --- |
| `pnpm dev` | Port 4101. Needs MongoDB and Redis running |
| `pnpm typecheck` | Type check |
| `pnpm lint` | ESLint and Prettier |
| `pnpm build` | Compiles to `dist/`, which production runs. Never edit `dist/` |

**API docs (Swagger UI):** http://localhost:4101/api/docs. On when `ENV=development`, otherwise only with `API_DOCS=true`. The text is in `src/openapi/`; request bodies are read from the Joi schemas.

## Layout of `src/`

A request goes `routes/v1/*.routes.ts` → `controllers/*.controller.ts` → `models/*.model.ts`. There is no service or repository layer for data; controllers call Mongoose directly. Follow that until the person asks for a restructure.

| Folder | Holds |
| --- | --- |
| `dto/` | Joi schemas and request/response types |
| `types/` | Data interfaces the models use |
| `constants/application.ts` | All enums and page limits |
| `constants/responseMessages.ts` | Response texts |
| `openapi/` | The API docs: `spec.ts` holds the routes, `examples.ts` the sample bodies |
| `queues/`, `utils/emailTemplates.ts` | Email jobs. See [`../WORKER/worker-overview.md`](../WORKER/worker-overview.md) |

Unused, do not copy from them: `controllers/enquiry.controller.ts`, `models/enquiry.model.ts`, `models/tradefair.model.ts`, `models/newsletter.model.ts`, `routes/v1/user.routes.ts`, `constants/lead.constants.ts`. For leads use `ELeadStatus` and `ELeadSource`.

## Patterns

- Wrap every handler in `asyncHandler`. Fail with `next(new AppError(message, status))`. Answer with `httpResponse(req, res, status, message, data)`.
- Validate with `validateJoiSchema(schema, req.body)` and answer 400 on failure.
- Read with `.lean()`, and filter `isDeleted: false` on posts, packages, destinations, leads and tags. Public reads also filter `status: EStatus.PUBLISHED`.
- Delete by setting `isDeleted`, as the existing delete handlers do. Categories are the exception and are really deleted.
- Slugs are made from the title or name by a `pre("save")` hook. Only packages accept one in a request. **Hooks do not run on `findByIdAndUpdate`**, so a title change there keeps the old slug, and publishing there does not set `publishedAt`.
- `PUT /package/:id` uses `save()`, so its hooks run. Posts and destinations still use `findByIdAndUpdate`.
- Response shapes, the `succcess` spelling, status codes and paging: [`../../docs/api/api-conventions.md`](../../docs/api/api-conventions.md).

## Access

Every protected route allows **only `admin`** today. In a router, public routes come first, then `router.use(authenticateUser, authorizeRoles(...))`, then protected routes. A route added above that line is public. A named route such as `/list` must come before `/:id`. More: [`authentication.md`](authentication.md). Every route: [`../../docs/api/endpoints.md`](../../docs/api/endpoints.md).

## Environment variables

`ENV`, `PORT`, `SERVER_URL`, `FRONTEND_URL`, `DATABASE_URL`, `REDIS_HOST`, `REDIS_PORT`, `REDIS_PASSWORD`, `REDIS_DB`, `ACCESS_TOKEN_SECRET`, `ACCESS_TOKEN_EXPIRY`, `REFRESH_TOKEN_SECRET`, `REFRESH_TOKEN_EXPIRY`, `USER_EMAIL`, `APP_PASSWORD`, `API_DOCS`.

The code reads `ENV`, not `NODE_ENV`. Unless `ENV=production`, error responses include stack traces.
