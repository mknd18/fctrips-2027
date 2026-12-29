# Login, tokens and roles

Code: `controllers/auth.controller.ts`, `middlewares/auth.middleware.ts`, `services/jwt.service.ts` in `apps/api/src/`.

- **Access token:** JWT that holds only the user id, 1 day by default. Sent as `Authorization: Bearer` or the `accessToken` cookie.
- **Refresh token:** JWT, also stored in Redis under the user id. One session per user: a second login replaces the first.
- **Cookies:** httpOnly, `sameSite: strict`, path `/api/v1`, domain taken from `SERVER_URL`. `/login` returns tokens only as cookies.
- **Roles:** `admin`, `manager`, `editor`, `worker`, `user`. Registration always gives `user`. No route changes a role.
- `authenticateUser` loads the user and keeps the result in memory for 15 minutes, so a block or role change can take that long. `clearUserCache(userId)` exists and nothing calls it.
- `authorizeRoles(...)` then checks the role. `rolePermissions` in the same file is exported and unused. It is not a permission design to build on.
- `/change-password` and `/self-identification` need a login. `/login` refuses a blocked or unconfirmed account.

Weak points, in order of risk: [`../../docs/architecture/security-architecture.md`](../../docs/architecture/security-architecture.md). How to test: [`../../docs/api/authentication-testing.md`](../../docs/api/authentication-testing.md). Who may do what is **not decided**: [`../../docs/security/security-model.md`](../../docs/security/security-model.md).
