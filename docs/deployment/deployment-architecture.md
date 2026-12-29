---
id: DOC-DEPLOY-ARCH
status: Today read from config files, not from the server
load_when: [deploying; ports, Nginx, PM2 or env variables]
verified: 2026-12-22
---

# Deployment Architecture

## Today

| Host | App | Port | Source |
| --- | --- | --- | --- |
| `fctrips.com`, `www` | Next.js website | 4100 | `apps/website/nginx/fctrips` |
| `api.fctrips.com` | Express API | 4101 | `apps/website/nginx/fctrips` |

- Nginx with Certbot in front, PM2 for processes, MongoDB and Redis on the same machine (`apps/website/ecosystem.config.js`).
- **Read on the server, 29 December 2026:** Ubuntu 24.04, 2 CPUs, 7.8 GB RAM, 96 GB disk, Node 24.14.0, PM2 6.0.14, MongoDB 7.0.31, Redis 7.0.15, all under the user `appuser`. PM2 runs `fctrips-api` (`~/apps/fctrips/fctrips-api-2025`), `fctrips-app` (`~/apps/fctrips/fctrips-app-2025`) and four other sites: `nubraecovillage`, `tyakshiecovillage`, `pangongecostay`, `yatraexpo`.
- That PM2 file also runs three unrelated sites on the same server, and its website entry is commented out.
- The API's database and token settings are under `env_production`, which PM2 applies only with `--env production`.
- From the next release, PM2 uses `ecosystem.fctrips.config.js` in the main folder. It names only `fctrips-api-2027` and `fctrips-web-2027`.
- There is a second PM2 file, `apps/api/ecosystem.config.js`, which calls the API `backend` and runs it in cluster mode with one instance. The server's process is named `fctrips-api` and runs in fork mode, so it does not use that one. **Do not raise the instance count:** users are cached in each process, and each process starts its own worker.
- **The Nginx config tells browsers to cache every website page for a year** (`expires 1y`, `immutable`). The live home page did not send that header on 29 December 2026, so the server's own file differs. Do not copy the one in this folder over it.

Release steps: [`../../_sop/RELEASE/releasing.md`](../../_sop/RELEASE/releasing.md).

### Env variables

- API: listed in `docs/api/authentication-testing.md`.
- Website: `ENV`, `HOST`, `PORT`, `API_HOST`, `NEXT_PUBLIC_GTM_ID` (`apps/website/app.config.ts`, `lib/gtm.ts`).

## Target

MongoDB stays. Redis moves to version 7, and the CRM runs as one more PM2 process. No database move is needed. The earlier version of this file gave a single Ubuntu 24.04 server with 6 vCPU, 16 GB RAM and 200 GB disk (minimum 4, 8, 100). Its origin is unknown, so confirm it. The CRM's address is undecided.
