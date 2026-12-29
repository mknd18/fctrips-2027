---
id: DOC-CRM-WORKFLOWS
status: PROPOSED. Roles and stages need Mukesh
load_when: [designing or building a CRM workflow]
verified: 2026-12-23
---

# CRM Workflows

Every staff action follows the same path, so each new workflow is a small addition.

```text
Screen → API route → permission → row visibility → Joi → transition allowed?
  → one update (filter: id + version + status) that also adds the log entry
  → 200 with the new version → job or Socket.IO event, if any
```

| Step fails | Answer |
| --- | --- |
| No permission for the action | 403 |
| Record hidden from this person | 404 |
| Bad input | 400 |
| Status move not allowed | 409 `INVALID_TRANSITION` |
| Someone else saved first | 409 `VERSION_CONFLICT`. The screen reloads and shows both |

## Workflows

| Workflow | Starts | Ends | Undecided |
| --- | --- | --- | --- |
| Handle a lead | An enquiry is saved as `new` | `converted`, `lost` or `garbage` | Stages, who may reopen, reasons for lost |
| Assign a lead | A manager picks a person | `assigned` is set and logged | Who may assign, or take one for themselves |
| Follow up | Staff set the next date | The date passes or a contact is logged | Reminders, and response time |
| Publish a package | Staff save a draft | `published`, and the page appears | Whether a second person must approve |
| Publish a trade fair | As above, with fair dates | Hidden after the fair ends | None |
| Manage staff | An admin invites a person | The person sets a password | Whether open registration stays |

Status tables: [`../domain/state-machines.md`](../domain/state-machines.md). Adding a workflow: [`../../_sop/CRM/adding-a-crm-workflow.md`](../../_sop/CRM/adding-a-crm-workflow.md).
