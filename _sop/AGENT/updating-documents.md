# Updating documents

## What does my change need?

| Change | Code | Test | Context or docs | Decision record | Database script | Other |
| --- | --- | --- | --- | --- | --- | --- |
| Bug fix, same behaviour as documented | Yes | Yes | Delete its entry in `known-issues.md` | | | |
| New page or form | Yes | By hand | `website-architecture.md` if it adds a workflow | | | Sitemap |
| New route | Yes | Yes | `endpoints.md` | | | |
| New field | Yes | Yes | `data-model.md` | | If old records need a value | |
| New collection | Yes | Yes | `data-model.md`, `domain-model.md` | **Yes** | For indexes | |
| Status or role rule | Yes | Yes | `state-machines.md` or `security-model.md` | If the method changes | If values change | Mukesh agrees first |
| Breaking API change | Yes | Yes | `endpoints.md`, `api-conventions.md` | If callers cannot move together | | Release plan |
| New dependency, service or app | Yes | Yes | `system-architecture.md` | **Yes** | | Ask first |
| New job | Yes | Yes | `worker-overview.md` | | | |
| Company fact | Config | | `company.md` | | | Mukesh confirms |
| Way of working | | | The file in `_sop/`, then the skill if its steps change | | | |

A requirement added, built or released also changes [`../../docs/traceability.md`](../../docs/traceability.md).

## Add or change a fact

1. Find its one home in [`../../context/GLOBAL/source-of-truth.md`](../../context/GLOBAL/source-of-truth.md). Change it there. Elsewhere, link.
2. Write what is true, short and dated. Say how you know, or use a marker.
3. Remove what is no longer true. Do not keep history in the text.
4. Keep a context file under about 90 lines. If it grows, move detail to `docs/`.

## Write a decision record

1. Copy [`../../_templates/ADR.md`](../../_templates/ADR.md) to `docs/decisions/` with the next number.
2. Give real options, including doing nothing. Say what gets worse.
3. Status is Proposed. Only Mukesh's words make it Accepted; write the date.
4. Add it to [`../../docs/decisions/README.md`](../../docs/decisions/README.md). If it waits for Mukesh, add it to the open questions.

## Add a skill or role

Use [`../../_templates/SKILL.md`](../../_templates/SKILL.md) and save it in `_agents/skills/`. Then add a wrapper in `.claude/skills/` of a few lines. Do this only for work that comes back often and goes wrong without it.

## Check

Run `node scripts/check-docs.mjs` from the project root.
