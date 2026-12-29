---
id: DOC-API-AUTH-TESTING
status: Today verified from code; first tests are pending
load_when: [testing login, tokens, roles or account emails]
verified: 2026-12-22
---

# Authentication Testing

Use a local database and made-up accounts. Never test with live credentials.

## Set up

1. Env names the API reads (`apps/api/src/config/config.ts`): `ENV`, `PORT`, `SERVER_URL`, `FRONTEND_URL`, `DATABASE_URL`, `REDIS_HOST`, `REDIS_PORT`, `REDIS_PASSWORD`, `REDIS_DB`, `ACCESS_TOKEN_SECRET`, `ACCESS_TOKEN_EXPIRY`, `REFRESH_TOKEN_SECRET`, `REFRESH_TOKEN_EXPIRY`, `USER_EMAIL`, `APP_PASSWORD`.
2. Set `ENV=development`, or the access cookie is HTTPS only. `SERVER_URL` must match the host you call, because it sets the cookie domain.
3. `cd apps/api && pnpm dev`.
4. Register always creates role `user`, and no route changes roles. Set `role: "admin"` in the local database.

## Manual run

```bash
API=http://localhost:4101/api/v1
curl -c jar -H 'Content-Type: application/json' \
  -d '{"email":"admin@example.com","password":"<local password>"}' $API/login
curl -b jar $API/package/<package id>       # 200 as admin
curl $API/package/<package id>              # 401 without a cookie
curl -b jar -c jar -X POST $API/refresh-token
curl -b jar -X PUT $API/logout
```

## Checks

| Check | Expected | Today |
| --- | --- | --- |
| Admin route without a token | 401 | OK (run) |
| Admin route as `user` | 403 | OK (code) |
| Register response has no password hash or code | absent | OK (test) |
| Change password when signed in | 200 or 201 | OK (test) |
| Self-identification without a token | 401 | OK (test) |
| Self-identification with a token | the user | OK (test) |
| Refresh with a token that is not the stored one | 401 | **Fails, 200** (run) |
| Login with a blocked account | refused | OK (test) |
| Refresh after logout | 401 | OK once the access cookie is gone (code) |
| Reset link after 15 minutes, or used twice | refused | OK (code) |

These fixes are in the code since 2026-12-23 and not live yet: `docs/pending-changes.md`. Refresh with a replaced token is still open.

## Target (proposed)

Turn the table into automated tests before the CRM uses login. The first ones are in `apps/api/tests/api.test.js`.
