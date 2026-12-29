# ADR-0005: Version checks and one-document writes

- **Status:** Goal accepted in the project brief. Method Proposed, needs Mukesh
- **Date:** 2026-12-23
- **Requirements:** DAT-01, DAT-02

**Context.** The brief calls for optimistic locking, database-level control and transaction-safe operations. The code has none: the last write wins. MongoDB transactions need a replica set. An earlier attempt failed on a standalone server, and whether the live server is a replica set is UNKNOWN.

**Options.**

1. Lock a record while someone edits. People leave screens open, so locks go stale.
2. A `version` number in the update filter, one document per write.
3. Option 2, plus transactions, by turning the live server into a one-member replica set.

**Decision.** Option 2 for all staff edits. Choose option 3 before the first feature that must change two documents together, such as a booking that also reduces a stock of fair passes. Prefer Mongoose's `optimisticConcurrency` with `save()`, or an explicit `version` filter with `updateOne`. Use one method everywhere; [`../database/database-architecture.md`](../database/database-architecture.md) assumes the explicit filter.

**Why.** Every operation planned so far fits in one document: a lead holds its own notes and log. That needs no server change.

**Consequences.** Every staff update sends the version it read and handles a 409. Old records need a starting version. Rules by case: [`../architecture/concurrency-strategy.md`](../architecture/concurrency-strategy.md).
