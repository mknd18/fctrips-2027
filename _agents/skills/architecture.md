# Skill: architecture

**Purpose.** Choose a design that fits one small team, one server and a live site.

**Inputs.** The problem, who has it, and how often. If only a solution was given, ask what it solves.

**Context.** [`architecture-principles.md`](../../context/GLOBAL/architecture-principles.md), [`docs/decisions/`](../../docs/decisions/README.md), and one file from `docs/architecture/`.

**Procedure.**

1. Check whether a decision already answers it.
2. Describe today from the code, not from the target.
3. Write two or three real options, with doing nothing as one.
4. Prefer the option that needs no new service, keeps `/api/v1` working and can be undone.
5. Split the work into steps that can each go live alone.
6. Record it: [`updating-documents.md`](../../_sop/AGENT/updating-documents.md).

**Rules.** Never present a target as existing. Name what gets worse. Numbers without a measurement are labelled as estimates.

**Validation.** Someone new could build it from the record, and see when to revisit it.

**Output.** A Proposed decision record, and changed documents.

**Stop when.** It needs money, a new service, downtime, or Mukesh's choice.
