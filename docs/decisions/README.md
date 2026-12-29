# Architecture decisions

One file per decision. A decision is **Accepted** only when Mukesh made or confirmed it. **Proposed** means: a recommendation, do not build on it without asking.

| No. | Decision | Status |
| --- | --- | --- |
| [0001](0001-mongodb-is-the-database.md) | MongoDB is the database for every app | Accepted 2026-12-22 |
| [0002](0002-api-owns-data-and-rules.md) | Only the API reaches data and enforces rules | Accepted 2026-12-23 |
| [0003](0003-worker-runs-inside-the-api.md) | The worker runs inside the API until there is a reason to split | Proposed |
| [0004](0004-agent-independent-knowledge.md) | Project knowledge does not depend on one AI tool | Accepted 2026-12-23 |
| [0005](0005-concurrency-control.md) | Version checks and one-document writes | Goal accepted, method proposed |
| [0006](0006-permissions-and-row-visibility.md) | Permissions by role, visibility in the query | Goal accepted, method and table proposed |
| [0007](0007-audit-trail.md) | A record of every staff change | Goal accepted, method proposed |
| [0008](0008-trade-fairs-are-packages.md) | Trade fairs are packages | Accepted 2026-12-22 |
| [0009](0009-swagger-ui-documents-the-api.md) | Swagger UI documents the API | Accepted 2026-12-24, who may see it is proposed |

## Write one when

a choice changes an app boundary, the stack, the shape of stored data, security, or the API contract, or would be costly to undo. Use [`../../_templates/ADR.md`](../../_templates/ADR.md) and the next number. An accepted decision is not edited: write a new one that replaces it, and mark the old one Superseded.
