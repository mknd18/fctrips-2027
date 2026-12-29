---
id: DOC-DB-ARCH
status: MongoDB CONFIRMED by Mukesh, 2026-12-22. Changes below are PROPOSED
sources: [apps/api/src/models, apps/api/src/config/db.ts, docs/database/mongodb-changes.js]
load_when: [any database, model or query work]
verified: 2026-12-22
---

# Database Architecture

**MongoDB is the platform's database**, for the website, the API and the CRM. Do not plan or add PostgreSQL.
The API reaches it through Mongoose. Redis holds refresh tokens and the BullMQ email queue.

## Rules

These are for new and changed code. Today's code does not follow all of them: no record has a `version`, and the live server lacks the draft fixes in `docs/pending-changes.md`.

- Only `apps/api` talks to MongoDB. The website and CRM use the REST API.
- Mongoose models in `apps/api/src/models` are the schema. MongoDB does not check references, so the API must.
- Embed what is read and saved with its parent: itinerary, stay, flight, `tradeFair`, lead notes and lead logs. Reference the rest by ObjectId.
- Change one document in one update. Then no transaction is needed. Transactions need a replica set, and none is shown in the repo.
- Every staff edit filters on the `version` it read and adds 1. No match means someone else saved first: return 409.
- A lead status change and its `logs` entry go in the same `updateOne`.
- `findByIdAndUpdate` skips `pre("save")` hooks. Set `publishedAt` explicitly when publishing.
- Drafts may be incomplete. Check required content when publishing.
- Deleting sets `isDeleted` and `deletedAt`. Slugs are unique only where `isDeleted` is false.
- Never pass request objects into a query. Validate with Joi first, because the sanitiser middleware is switched off.
- Timestamps are stored in UTC and shown in Asia/Kolkata. Prices are plain numbers with a currency.
