# Skill: security review

**Purpose.** Find how a change could expose customers, accounts or the server.

**Inputs.** The change, and who can reach it.

**Context.** [`security-architecture.md`](../../docs/architecture/security-architecture.md), and [`security-model.md`](../../docs/security/security-model.md) for roles.

**Procedure.** [`security-check.md`](../../_sop/SECURITY/security-check.md). Then think as an outsider: change an id, add a field the form does not show, repeat the request 100 times, send an object where text is expected.

**Rules.** Report only what you can show, with the steps, worst first. Separate a new fault from a known one. Never test on the live site. Never copy a secret or a customer's details into the report.

**Validation.** Each finding can be repeated on a local copy, and is gone after the fix.

**Output.** Findings with file and line, effect and fix. A known issue that stays goes into `security-architecture.md`.

**Stop when.** Live data may already be exposed. Tell Mukesh at once.
