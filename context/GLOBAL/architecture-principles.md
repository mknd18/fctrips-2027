# Architecture principles

One line each. The reasons are in the linked documents.

1. **The API is the only door to data.** Website and CRM never open MongoDB, Redis or the queue. [ADR-0002](../../docs/decisions/0002-api-owns-data-and-rules.md)
2. **The server decides.** Validation, permissions and allowed status moves are enforced in the API, whatever a screen shows. [ADR-0006](../../docs/decisions/0006-permissions-and-row-visibility.md)
3. **MongoDB, one document at a time.** Design so one update is enough. [ADR-0001](../../docs/decisions/0001-mongodb-is-the-database.md), [ADR-0005](../../docs/decisions/0005-concurrency-control.md)
4. **No silent overwrite.** Staff edits check a version and return 409 when someone else saved first. Not built yet. [ADR-0005](../../docs/decisions/0005-concurrency-control.md)
5. **Staff changes leave a trace.** Who, what, when, from what, to what. Not built yet. [ADR-0007](../../docs/decisions/0007-audit-trail.md)
6. **The saved record is the truth.** Emails, Socket.IO events and queue jobs announce a change. Losing one must not lose data.
7. **Slow work goes to a queue**, in jobs that are safe to run twice. [ADR-0003](../../docs/decisions/0003-worker-runs-inside-the-api.md)
8. **`/api/v1` only grows.** Removing or renaming needs every caller changed in the same release.
9. **Everything FCTRIPS sells is a package** at `/package/[slug]`, trade fairs included. [ADR-0008](../../docs/decisions/0008-trade-fairs-are-packages.md)
10. **Knowledge is tool-neutral.** Facts and rules live in `context/`, `docs/` and `_sop/`. [ADR-0004](../../docs/decisions/0004-agent-independent-knowledge.md)
11. **Prefer the plain solution.** Add a layer, package or service when a second real need appears.
