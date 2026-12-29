---
id: DOC-DB-MIGRATIONS
status: Living. Add an entry for every change to stored data or indexes
load_when: [changing an index or stored data; asking what has been run where]
verified: 2026-12-22
---

# Migration History

There is no migration tool. Changes are `mongosh` scripts kept in `docs/database/`. No earlier changes were recorded, so the history before 22 December 2026 is unknown.

| Date written | Script | What it does | Mac | Live server |
| --- | --- | --- | --- | --- |
| 2026-12-22 | [`mongodb-changes.js`](mongodb-changes.js) | Drops unique indexes that block drafts and slug reuse, repairs package `images`, fills missing `publishedAt`, adds slug, list, search, trade fair and lead indexes | Not run | Not run |

`mongodb-changes.js` was tested on temporary databases only, last on 2026-12-23. It belongs to set B in [`../pending-changes.md`](../pending-changes.md): deploy that API first, because the old models recreate the old indexes.

## Decisions

- 2026-12-22: MongoDB stays. Mukesh dropped the planned move to PostgreSQL 18, and nothing was migrated.

## Running a change

1. Back up the database.
2. Preview: `mongosh "$DATABASE_URL" mongodb-changes.js`. It prints each step and changes nothing.
3. Apply: `APPLY=1 mongosh "$DATABASE_URL" mongodb-changes.js`. It is safe to run again.
4. Restart the API and open a package page and the blog.
5. Write the date in the table. Only Mukesh, or someone Mukesh asks, runs a change on the live server.

Rules for writing one: [`schema-strategy.md`](schema-strategy.md).
