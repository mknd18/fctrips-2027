# docs/: how the system is built

Load only the file your task needs. Start from [`../context/README.md`](../context/README.md) for a task: it is shorter. Every architecture and API file separates **Today** (read from the code) from **Target** (planned, not built).

| Task | Load |
| --- | --- |
| Any first look | `architecture/system-architecture.md` |
| Errors, logs, health, scaling | `architecture/reliability.md` |
| Decide which app or folder code belongs in | `architecture/application-boundaries.md` |
| Trace a page, form or email end to end | `architecture/data-flow.md` |
| Fields, relations and indexes today | `architecture/data-model.md` |
| Edits that can collide, queues, retries | `architecture/concurrency-strategy.md` |
| Auth, roles, secrets, personal data | `architecture/security-architecture.md` |
| Call or change an endpoint | `api/api-conventions.md` (shapes, codes, paging), `api/endpoints.md` (every route), `api/api-architecture.md` (request path, CRM routes) |
| Test login or tokens | `api/authentication-testing.md` |
| How website pages load data, cache and rank | `website/website-architecture.md` |
| Plan or build the CRM | `crm/crm-architecture.md`, `crm/workflow-architecture.md` |
| Queues, retries, dead jobs | `worker/worker-architecture.md` |
| Servers, ports, Nginx, PM2 | `deployment/deployment-architecture.md` |
| Fixes in this folder that are not live yet, and how to release them | `pending-changes.md` |
| Database rules, planned changes, what was run | `database/` |
| Tests and checks | `testing/testing-strategy.md` |
| What is built, pending or undecided | `traceability.md` |
| Why a choice was made | `decisions/README.md` |
| What Mukesh has not decided | `requirements/open-questions.md` |
| Where facts came from, and conflicts | `requirements/source-review.md` |
| Who may see which data | `security/security-model.md` |
| Lead states and domain terms | `domain/` |

## Markers

- **(code)** or a file path: read in the source.
- **(run)**: seen by running a copy of the API with database calls stubbed. Not tested against a real MongoDB.
- **(log)**: seen in `apps/api/logs/`.
- **(guess)**: inferred. Confirm before relying on it.
- **(proposed)**: a suggestion nobody has approved.

Paths are relative to the repository root. The code was read on 2026-12-22. It was checked again on 2026-12-23. If code and docs disagree, the code wins: fix the doc in the same change.
