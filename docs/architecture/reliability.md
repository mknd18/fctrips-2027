---
id: DOC-ARCH-RELIABILITY
status: Today verified from code; Target proposed
load_when: [error handling, logging, health checks, outages, scaling]
verified: 2026-12-23
---

# Errors, Logging, Health and Scaling

## Today

| Area | What happens | Source (`apps/api/src/`) |
| --- | --- | --- |
| Errors in a handler | `asyncHandler` passes them to one error handler, which picks the status and answers | `utils/asyncHandler.ts`, `middlewares/errorHandler.middleware.ts` |
| Uncaught error or rejection | Logged, then the process exits | `server.ts` |
| Logs | Winston to console and `logs/` files. The files never rotate and are 9 MB | `config/logger.ts` |
| Request log | One line per request, no request id | `app.ts` |
| Health check | None that works. `GET /tag/health` is unreachable | `routes/v1/tag.routes.ts` |
| Alerts, metrics | None | |
| MongoDB down at start | Process exits. Later drops reconnect | `config/db.ts` |
| Redis error, production | **Process exits** | `config/redis.ts` |
| API down | Website package pages show "not found", because `fetchPackageBySlug` turns every failure into `null`. The website build stops at `/blog` | `apps/website/lib/packageData.ts` |
| Shutdown | HTTP, queue, worker, Redis, MongoDB, in that order | `server.ts` |

**The "not found" answer matters for search:** during an API outage, Google can see a live package as a missing page.

## Target (proposed)

1. Redis loss must not end the process. Pages and enquiries keep working; login and email wait.
2. `GET /health` answers whether MongoDB and Redis are reachable, with no details, for an uptime monitor.
3. Tell "not found" (404) from "API unavailable" (an error page with status 500) on the website.
4. Every request gets an id that appears in its log lines and in error responses.
5. Logs carry ids and event names, never email bodies, tokens or contact details. Rotate the files.
6. An alert when an enquiry email fails for good: [`../worker/worker-architecture.md`](../worker/worker-architecture.md).

## Scaling

One process of each app on one server fits a business of this size. Before running more than one API process: move the user cache to Redis, add the Socket.IO Redis adapter, and decide where the worker runs ([ADR-0003](../decisions/0003-worker-runs-inside-the-api.md)). Cache pages before adding servers.
