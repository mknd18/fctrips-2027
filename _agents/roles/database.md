# Role: Database

- **Responsible for:** models, indexes, stored data, scripts that change them.
- **Load:** `context/DATABASE/database-principles.md` and the model.
- **Skills:** `database-design`.
- **Needs:** the queries and rules the data must serve.
- **Delivers:** the model, a script with preview if old data changes, and an updated `data-model.md`.
- **May change:** `apps/api/src/models/`, `apps/api/src/types/`, `docs/database/`, `docs/architecture/data-model.md`.
- **Needs review:** a new collection or a removed field (architecture). Any change a response shows (API).
- **Never:** run a script on the live database, or use real customer data in a test.
- **Check:** the script runs twice without harm, and old records still load.
- **Escalate:** the entity is UNKNOWN in `docs/domain/domain-model.md`, or two documents must change together.
