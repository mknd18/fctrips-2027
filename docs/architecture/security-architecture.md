---
id: DOC-ARCH-SECURITY
status: Today verified from code; Target proposed
load_when: [auth, roles, tokens, secrets, personal data, public endpoints]
verified: 2026-12-22
---

# Security Architecture

Never put a secret value in docs, code, logs or commits. Name the variable only.

## Today

| Control | State | Source (`apps/api/src/`) |
| --- | --- | --- |
| Passwords | bcrypt, 10 rounds | `models/user.model.ts` |
| Access token | JWT holding the user id, default 1 day. Read from `Authorization: Bearer` or a cookie | `services/jwt.service.ts`, `middlewares/auth.middleware.ts` |
| Refresh token | JWT, stored in Redis under the user id, so one session per user | `services/jwt.service.ts` |
| Cookies | httpOnly, SameSite strict, path `/api/v1` | `controllers/auth.controller.ts` |
| Roles | Content writes need `admin`. Other roles exist but unlock nothing | `routes/v1/` |
| Input checks | Joi on most bodies, 16 KB JSON limit | `dto/`, `app.ts` |
| Headers | Helmet on. CORS allows every origin | `app.ts` |
| API docs page | Lists every route, staff routes included. Off unless `ENV=development` or `API_DOCS=true` | `config/config.ts`, `app.ts` |
| Rate limiting | None | |
| MongoDB operator filter | Written but switched off | `app.ts` |

### Weak points, most serious first

Points 1, 2, 6 and 7 are fixed in this folder since 2026-12-23 and are **still true on the live server**: `docs/pending-changes.md`. The rest have no fix yet.

1. **Secrets were in the repository,** including a database root login. They are out of the files, and must still be changed on the server.
2. **Register returns private data.** The response contains the password hash and the email confirmation code, so an account can be confirmed without owning the email (run).
3. **Logs hold secrets and personal data.** Email jobs are logged whole, including reset links, codes, names and phone numbers. They go to files, and on the live server also to MongoDB for 30 days (`queues/`, `config/logger.ts`). The `logs/` folder is inside the project copy.
4. **Stack traces reach the client** unless `ENV=production`. PM2 sets only `NODE_ENV`, which the API does not read, so the live server needs `ENV=production` in its `.env`; not checked (`config/config.ts`, `utils/createHttpError.ts`; run).
5. **Refresh accepts a replaced token.** It checks that some token is stored for the user, not that it is the same one (run).
6. **Public enquiry accepts staff fields.** Anyone can set `assigned`, `priority`, `notes` and `logs` (run; `dto/lead.dto.ts`).
7. **Login skips checks.** It does not test email confirmation or `isBlocked`. Blocked users are stopped later, at protected routes.
8. **Forgot password reveals accounts:** an unknown email returns 404.
9. The refresh cookie is not marked `secure` at login.
10. Author email and role appear in public blog and package responses (`controllers/`).

## Target (proposed)

1. Every route is private unless listed as public in `docs/api/endpoints.md`.
2. Routes check a permission such as `lead.assign`, not a role name. Who gets which permission is Mukesh's decision and still open.
3. Lead data is visible only to signed-in staff, and every change records who made it.
4. CORS allows only the website and CRM origins.
5. Rate limits on login, register, forgot password, enquiry and newsletter.
6. Reject MongoDB operators in input. The existing filter cannot simply be switched on: it assigns `req.query`, which Express 5 forbids (log). Clean the body and validate queries with Joi instead.
7. Socket.IO checks the same access token when a client connects, and applies the same permissions to each event.
8. Logs carry ids, not email bodies, tokens or phone numbers.
9. Every staff change writes an audit entry: [ADR-0007](../decisions/0007-audit-trail.md).
10. Jobs carry ids, not secrets or full customer records, once the worker can read them from the database.

## Row-level visibility and company boundaries

- **Rows:** the API adds the "which leads may this person see" filter to the query itself, so a hidden lead answers 404 and never appears in a count. Rules are open: [ADR-0006](../decisions/0006-permissions-and-row-visibility.md).
- **Tenants:** FCTRIPS is one company. There is no tenant field and none is planned. If a second company or an agent login is ever needed, that is a new decision.
