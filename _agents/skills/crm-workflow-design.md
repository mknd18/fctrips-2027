# Skill: CRM workflow design

**Purpose.** Turn how staff work into states, permissions, routes and screens.

**Inputs.** What staff do today, by whom, and where it goes wrong. Ask for a real example.

**Context.** [`crm-overview.md`](../../context/CRM/crm-overview.md), [`leads.md`](../../context/DOMAIN/leads.md), [`workflow-architecture.md`](../../docs/crm/workflow-architecture.md).

**Procedure.** [`adding-a-crm-workflow.md`](../../_sop/CRM/adding-a-crm-workflow.md). Decide:

- **Status or field?** A status answers "where is it in the process?". A date, a person or a priority is a field.
- **What must be true to move on?** Require only what staff really have at that moment.
- **What does the next person need to see?**

**Rules.** Use the fields already in the `Lead` model. The API holds the rule, the screen shows it. Every change is logged with who and when.

**Validation.** Walk the real example through it, then the same with a mistake, an absent colleague and two people at once.

**Output.** A filled-in [`WORKFLOW.md`](../../_templates/WORKFLOW.md), and rows in `workflow-architecture.md`.

**Stop when.** Roles, stages or limits are not confirmed, or the CRM build is not approved.
