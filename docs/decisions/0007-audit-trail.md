# ADR-0007: A record of every staff change

- **Status:** Goal accepted in the project brief. Method Proposed, needs Mukesh
- **Date:** 2026-12-23
- **Requirements:** AUD-01

**Context.** The brief calls for audit logging. Today a lead has a `logs` list that nothing writes, and application logs disappear after 30 days.

**Options.**

1. A `logs` list inside each document. Saved in the same write, but grows, and a deleted document takes its history along.
2. A separate `auditevents` collection. One place to search, but a second write that can fail alone without transactions.
3. Both: lead history inside the lead, everything else in the collection.

**Decision.** Option 3. Lead status moves, assignments and notes go in the lead's `logs`, in the same update. Content, user, role and login events go in `auditevents`: who, when, action, record type and id, changed fields, request id. If that second write fails, log an error and do not undo the change.

**Why.** The lead's history is part of the work, so it must never be missing. For the rest, a rare gap is acceptable and avoids a replica set.

**Consequences.** Entries are only added. They hold field names and safe values, never passwords, tokens or full contact details. How long to keep them and who may read them is open.
