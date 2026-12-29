# CRM: `apps/crm` (not built)

The CRM is a new build. Mukesh confirmed on 22 December 2026 that no earlier CRM code exists to reuse. Its folder is **`apps/crm`**, which is empty. The plan has five stages. Stages 1 and 2 prepare the API and trade fair pages: [`../../docs/pending-changes.md`](../../docs/pending-changes.md). Stages 3 to 5, the CRM itself, are **not approved yet**, so do not start them.

Design: [`../../docs/crm/crm-architecture.md`](../../docs/crm/crm-architecture.md). Workflows: [`../../docs/crm/workflow-architecture.md`](../../docs/crm/workflow-architecture.md). Lead facts: [`../DOMAIN/leads.md`](../DOMAIN/leads.md).

## Known

- It is a CRM and CMS for FCTRIPS employees, who create and update packages and manage leads.
- It is planned on Next.js 16 and uses the API at `/api/v1`. It never opens the database.

## What the API already gives it

| Need | State |
| --- | --- |
| Login, refresh, logout | Exists, with httpOnly cookies |
| Create, edit, delete packages, destinations, posts, tags, categories | Exists, `admin` only |
| List drafts | **Missing.** Package lists return published items only |
| List, view, assign or update leads | **Missing.** Only `POST /enquiry` exists |
| Upload images | **Missing.** Image fields are plain paths |
| Live updates | **Missing.** No Socket.IO |

## Already decided by the code

- The code already holds an ownership rule for content: someone who is not `admin` can edit or delete only items they wrote, and their new items are saved as `draft`. It cannot run today, because every such route allows only `admin`.

## GUESS: confirm before building

- `admin` and `manager` see all leads, and other staff see only leads assigned to them.
- `editor` manages content and cannot see leads.
- Staff use a short list of the 18 values in `ELeadStatus`. A proposal is in [`../../docs/domain/state-machines.md`](../../docs/domain/state-machines.md).
- The CRM will be on its own subdomain. Login cookies are set for the API's domain with `sameSite: "strict"`, so test login early.
