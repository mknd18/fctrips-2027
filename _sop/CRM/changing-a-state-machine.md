# Changing a status or an allowed move

The tables live in [`../../docs/domain/state-machines.md`](../../docs/domain/state-machines.md). They are PROPOSED until Mukesh confirms the stages.

1. Write the change as rows: from, to, who, what is required (such as a reason), what happens after.
2. Get Mukesh's agreement. A status is a business rule.
3. Search for the status value in `apps/`. Lists, filters, colours and emails may depend on it.
4. Change the table in the document, then the enum in `apps/api/src/constants/application.ts`, then the transition table in the API.
5. **Removing or renaming a value** leaves old records behind. Write a migration: [`../DATABASE/changing-the-database.md`](../DATABASE/changing-the-database.md). Keep the old value readable until it has run.
6. The update filters on the current status and version, and adds the log entry in the same write.
7. Test every allowed move, and at least one forbidden move from each status, which must return 409 and change nothing.
