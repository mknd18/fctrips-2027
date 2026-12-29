# Skill: documentation

**Purpose.** Keep the smallest set of files that lets someone work correctly.

**Inputs.** What changed, and the proof.

**Context.** [`source-of-truth.md`](../../context/GLOBAL/source-of-truth.md) for where a fact lives.

**Procedure.** [`updating-documents.md`](../../_sop/AGENT/updating-documents.md). Decide:

- **Would someone go wrong without this line?** If not, leave it out.
- **Does it exist already?** Change it there and link.
- **Is it today or target?** Say which.

**Rules.** Plain words and short sentences. Real paths. No copied code that will change. No secrets, no customer details. Unknown things carry a marker.

**Validation.** `node scripts/check-docs.mjs` passes, and each claim was read in its source.

**Output.** Changed files, and what was removed.

**Stop when.** Only Mukesh knows the answer. Add it to `open-questions.md`.
