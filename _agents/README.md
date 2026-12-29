# _agents/: skills and roles, for any AI tool

**One agent does everything by default.** It reads `AGENT.md`, picks its task in [`../context/README.md`](../context/README.md), and opens a skill if one fits. Roles matter only when work is split between agents, or when someone wants a focused review.

```text
Task → row in context/README.md → context file → procedure in _sop/ → skill, if judgement is needed
     → decisions that apply → do it → check it → update documents
```

Stop loading when you can name the files you will change and how you will check them.

## Skills

A procedure says which steps. A skill adds the judgement: what to decide, what to watch for, when to stop.

| Skill | Use it to |
| --- | --- |
| [`architecture`](skills/architecture.md) | Choose between designs, or change a boundary |
| [`database-design`](skills/database-design.md) | Shape a collection, index or migration |
| [`api-design`](skills/api-design.md) | Shape a route |
| [`crm-workflow-design`](skills/crm-workflow-design.md) | Turn a staff process into states, routes and screens |
| [`website-workflow-design`](skills/website-workflow-design.md) | Turn a visitor's goal into pages and forms |
| [`frontend-ui`](skills/frontend-ui.md) | Build a screen for the website or CRM |
| [`package-configuration`](skills/package-configuration.md) | Enter or change what FCTRIPS sells |
| [`background-jobs`](skills/background-jobs.md) | Move work to the queue safely |
| [`testing`](skills/testing.md) | Choose and write tests |
| [`security`](skills/security.md) | Review a change for risk |
| [`documentation`](skills/documentation.md) | Keep these files right and small |

## Roles

| Role | Owns | Reviews |
| --- | --- | --- |
| [`architecture`](roles/architecture.md) | `docs/architecture/`, `docs/decisions/` | Anything that crosses apps |
| [`api`](roles/api.md) | `apps/api/src/`, except models | |
| [`database`](roles/database.md) | `apps/api/src/models/`, `docs/database/` | Queries and indexes |
| [`frontend`](roles/frontend.md) | `apps/website/`, later `apps/crm/` | |
| [`qa`](roles/qa.md) | Tests, `docs/testing/` | Every change, including security |
| [`documentation`](roles/documentation.md) | `context/`, `_sop/`, other `docs/` | Links and facts |

## For every role

- Obey `AGENT.md`. A role narrows what an agent does and never adds permission.
- Work outside your files goes to that role as a short note: what is needed, why, and the contract between you.
- **Stop and ask the person** when an answer is on the "Never guess" list, a decision is only Proposed, two sources conflict, or the step touches production.
- Hand over: what changed, what was checked, what was assumed, what is left.
