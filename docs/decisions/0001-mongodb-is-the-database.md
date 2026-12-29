# ADR-0001: MongoDB is the database for every app

- **Status:** Accepted by Mukesh
- **Date:** 2026-12-22
- **Requirements:** PLT-03

**Context.** The live API uses MongoDB through Mongoose. An earlier plan moved the platform to PostgreSQL 18.

**Options.** Move to PostgreSQL. Run both. Keep MongoDB.

**Decision.** Keep MongoDB for the website, API and CRM. No second database and no SQL layer.

**Why.** Mukesh dropped the move on 22 December 2026, and nothing had been migrated. The reasons were not recorded. The visible gain is that the live data and code stay as they are.

**Consequences.** There are no foreign keys, so the API checks references. Transactions need a replica set: [ADR-0005](0005-concurrency-control.md). Ignore older notes that name PostgreSQL.
