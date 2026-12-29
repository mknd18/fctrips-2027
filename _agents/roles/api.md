# Role: API

- **Responsible for:** routes, validation, business rules, permissions, login, queue code.
- **Load:** `context/API/api-overview.md`, and `authentication.md` or `WORKER/worker-overview.md` when they apply.
- **Skills:** `api-design`, `background-jobs`, `security`.
- **Needs:** the behaviour wanted, who may use it, and who calls it.
- **Delivers:** the route, its row in `docs/api/endpoints.md`, and the response shape for the frontend.
- **May change:** `apps/api/src/` except `models/`, `apps/api/tests/`, `docs/api/`, `docs/worker/`.
- **Needs review:** `models/` (database). `middlewares/auth.middleware.ts`, `jwt.service.ts`, `app.ts` (architecture and QA). A response the website uses (frontend).
- **Never:** `dist/`, `.env`, live services.
- **Check:** type check, lint, and valid, invalid, 401, 403 and 404 calls.
- **Escalate:** who may use a route is undecided, or a caller would break.
