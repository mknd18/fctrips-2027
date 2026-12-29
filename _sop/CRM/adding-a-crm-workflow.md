# Adding a CRM workflow

**The CRM is not approved to start.** Check Q-01 in [`../../docs/requirements/open-questions.md`](../../docs/requirements/open-questions.md) first. Writing a specification is fine without it.

1. **Specify.** Fill in [`../../_templates/WORKFLOW.md`](../../_templates/WORKFLOW.md). Who starts it, what changes, who may do it, what is logged, what can go wrong. Mark every answer you do not have.
2. **Settle the gaps** that change the design. Do not guess roles, stages or limits.
3. **States.** If a status is involved, follow [`changing-a-state-machine.md`](changing-a-state-machine.md).
4. **API.** Build the route: [`../API/changing-the-api.md`](../API/changing-the-api.md). Follow the path in [`../../docs/crm/workflow-architecture.md`](../../docs/crm/workflow-architecture.md): permission, visibility, validation, one update with version and log entry.
5. **Test the API** for each role, a hidden record, a stale version and a forbidden move.
6. **Screen.** Show loading, empty, error, no permission and "someone else changed this" states. Hide what the person may not do.
7. **Update** the workflow table and `docs/traceability.md`.
