# Database

MongoDB through Mongoose 9. The models in `apps/api/src/models/` are the schema. Redis holds refresh tokens and the queue, and nothing that must survive.

| Collection | Model | Deletes |
| --- | --- | --- |
| Users | `user` | No route |
| Packages, destinations, posts, tags | same names | Soft: `isDeleted`, `deletedAt` |
| Categories | `category` | **Permanent** |
| Leads | `lead` | Soft field exists, no route |
| Newsletter subscribers | `subscribe` | No route |
| `application_logs` | Nothing since 2026-12-23 | Old entries expire after 30 days |

## Rules for new and changed code

- Embed what is saved with its parent. Reference the rest by ObjectId and check that the target exists, as `validateReferences` in `package.controller.ts` does.
- Change one document in one update. Transactions need a replica set, and an earlier attempt failed because the local database was not one.
- `findByIdAndUpdate` skips `pre("save")` hooks. Slugs and `publishedAt` are not set there.
- A new field is optional or has a default, because old records lack it.
- Index and data changes are scripts with a preview mode, recorded in [`../../docs/database/migration-history.md`](../../docs/database/migration-history.md). Only Mukesh, or someone Mukesh asks, runs one on the live server.
- Names: models singular, fields `camelCase`, dates end in `At`, flags start with `is`.

Every field: [`../../docs/architecture/data-model.md`](../../docs/architecture/data-model.md). Full rules: [`../../docs/database/database-architecture.md`](../../docs/database/database-architecture.md). Planned changes: [`../../docs/database/schema-strategy.md`](../../docs/database/schema-strategy.md).
