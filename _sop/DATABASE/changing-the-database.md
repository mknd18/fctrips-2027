# Changing the database

Facts: [`../../context/DATABASE/database-principles.md`](../../context/DATABASE/database-principles.md). Current fields: [`../../docs/architecture/data-model.md`](../../docs/architecture/data-model.md).

## Add a field

Follow "Add a field" in [`../API/changing-the-api.md`](../API/changing-the-api.md).

## Add a collection

1. Check that it is not already part of a document. Embed it if it is always read and saved with its parent and stays small.
2. Fill in [`../../_templates/DATABASE-ENTITY.md`](../../_templates/DATABASE-ENTITY.md). If the entity is UNKNOWN in [`../../docs/domain/domain-model.md`](../../docs/domain/domain-model.md), get Mukesh's answer first. Write a decision record.
3. Add the interface in `types/`, then the model. Copy `tag.model.ts` for a small one.
4. Add indexes only for queries that exist. State each query beside its index. Use a unique index for every "only one" rule.
5. Update `data-model.md`, `domain-model.md` and `core-entities.md`.

## Change stored data or an index (a migration)

There is no migration tool. Write a `mongosh` script in `docs/database/`, in the style of `mongodb-changes.js`:

1. It prints what it would do, and changes nothing unless `APPLY=1`.
2. It can run twice without harm.
3. Add before you remove: add the new field, deploy code that reads both, move the data, then remove the old field in a later release.
4. Test it on a local copy with made-up data. Run it twice.
5. Add a row to [`../../docs/database/migration-history.md`](../../docs/database/migration-history.md), with "Not run".
6. Give Mukesh the backup, preview and apply commands. **Never run it on the live server yourself.**

Dropping an index needs the model changed and deployed first, or Mongoose creates the index again.
