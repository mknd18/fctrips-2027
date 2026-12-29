---
id: DOC-SEC-MODEL
status: Today verified from code. Roles are not decided
load_when: [deciding who may see or do something; handling customer data]
verified: 2026-12-22
---

# Security Model

How each control works, and the known weak points: [`../architecture/security-architecture.md`](../architecture/security-architecture.md).

## What needs protecting

| Data | Where it is | Who may see it today |
| --- | --- | --- |
| Leads: name, email, phone, location, travel wishes | MongoDB, API logs, email inbox | Anyone with database, server or inbox access. No API route returns them |
| Accounts: password hash, codes, reset tokens | MongoDB, partly in API logs | Database and server access. `/register` also returns some of it |
| Newsletter subscribers | MongoDB | Database access |
| Passwords and token secrets | `.env` files, and in plain text in files listed in the document above | Anyone with the folder |
| Drafts | MongoDB | `admin` |

## Rules that hold now

- Every content change needs the `admin` role.
- Only the API reaches the database.
- Logs and `.env` files stay out of git and out of anything shared.

## Not decided (ask Mukesh)

- What `manager`, `editor` and `worker` may do. The guesses are in [`../../context/CRM/crm-overview.md`](../../context/CRM/crm-overview.md).
- Whether staff see all leads or only their own.
- How long leads and logs are kept. Logs in MongoDB expire after 30 days; leads never do.
- How long audit entries are kept, and who may read them. That they are needed is settled by the brief of 23 December 2026: [ADR-0007](../decisions/0007-audit-trail.md).

## Shape of the permission table (PROPOSED)

Every cell below `admin` is REQUIRES_CONFIRMATION. "Own" means the lead is assigned to them, or they wrote the item.

| Permission | admin | manager | editor | worker |
| --- | --- | --- | --- | --- |
| `lead.read` | all | all? | none? | own? |
| `lead.update`, `lead.note` | all | all? | none? | own? |
| `lead.assign` | yes | yes? | no? | no? |
| `content.write` (as draft) | yes | yes? | yes? | no? |
| `content.publish` | yes | yes? | no? | no? |
| `user.manage`, `audit.read` | yes | no? | no? | no? |

`user` is a website account and gets no staff permission.
