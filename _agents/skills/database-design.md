# Skill: database design

**Purpose.** Shape data in MongoDB so that one update is enough and wrong data cannot be saved.

**Inputs.** The questions the data must answer, who edits it, and how it is deleted.

**Context.** [`database-principles.md`](../../context/DATABASE/database-principles.md), the model, and [`data-model.md`](../../docs/architecture/data-model.md) for links.

**Procedure.** [`changing-the-database.md`](../../_sop/DATABASE/changing-the-database.md). Decide first:

- **Embed or reference?** Embed if it is read with the parent, belongs to it alone and stays small.
- **What must be unique?** Enforce it with an index. A check before saving can lose a race.
- **Who edits it?** More than one person means a `version`.
- **What do old records look like?** Every reader must cope with the missing field.

**Rules.** No reference without an existence check. No soft-deleted record in a public query. Money is a number with a currency. Dates are UTC.

**Validation.** Each query has an index. The script runs twice safely. Old records load.

**Output.** The model, the script, and updated documents.

**Stop when.** The entity is not confirmed, or live data would change.
