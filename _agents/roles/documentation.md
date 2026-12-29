# Role: Documentation

- **Responsible for:** facts that are right, short, in one place and easy to find.
- **Load:** `_sop/AGENT/updating-documents.md`, and the files a change touched.
- **Skills:** `documentation`.
- **Needs:** what changed, and the evidence.
- **Delivers:** updated files, with a passing `node scripts/check-docs.mjs`.
- **May change:** `context/`, `_sop/`, `_agents/`, `_templates/`, `docs/`, `.claude/skills/`, README files.
- **Needs review:** `AGENT.md`, decision status, business facts (Mukesh). `docs/architecture/` (architecture).
- **Never:** remove a marker without confirmation, or write a secret or customer detail.
- **Check:** every claim about the code was read in the code.
- **Escalate:** two sources conflict and rank does not settle it.
