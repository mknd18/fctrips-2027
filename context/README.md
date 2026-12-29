# context/: what is true about FCTRIPS

Find your task. Load only that row. Paths without a folder prefix are in `context/`.

| Your task | Load | Then follow |
| --- | --- | --- |
| Fix a bug | [`known-issues.md`](known-issues.md) and the app's overview | [`making-a-change`](../_sop/DEVELOPMENT/making-a-change.md) |
| Website page or form | [`WEBSITE/website-overview.md`](WEBSITE/website-overview.md) | [`website-pages`](../_sop/WEBSITE/website-pages.md) |
| Page wording, contact details, prices, terms | [`DOMAIN/company.md`](DOMAIN/company.md) | [`website-pages`](../_sop/WEBSITE/website-pages.md) |
| Add or change a package | [`PACKAGES/package-model.md`](PACKAGES/package-model.md) | [`adding-a-package`](../_sop/WEBSITE/adding-a-package.md) |
| Trade fair | the row above and [`PACKAGES/trade-fairs.md`](PACKAGES/trade-fairs.md) | [`adding-a-package`](../_sop/WEBSITE/adding-a-package.md) |
| API route or field | [`API/api-overview.md`](API/api-overview.md) | [`changing-the-api`](../_sop/API/changing-the-api.md) |
| Login, tokens, roles | [`API/authentication.md`](API/authentication.md) | [`security-check`](../_sop/SECURITY/security-check.md) |
| Model, index, stored data | [`DATABASE/database-principles.md`](DATABASE/database-principles.md) | [`changing-the-database`](../_sop/DATABASE/changing-the-database.md) |
| Enquiry or lead | [`DOMAIN/leads.md`](DOMAIN/leads.md) and the app's overview | the app's procedure |
| CRM screen or workflow | [`CRM/crm-overview.md`](CRM/crm-overview.md) and [`DOMAIN/leads.md`](DOMAIN/leads.md) | [`adding-a-crm-workflow`](../_sop/CRM/adding-a-crm-workflow.md) |
| Email or background job | [`WORKER/worker-overview.md`](WORKER/worker-overview.md) | [`adding-a-background-job`](../_sop/WORKER/adding-a-background-job.md) |
| Release | [`../docs/deployment/deployment-architecture.md`](../docs/deployment/deployment-architecture.md) | [`releasing`](../_sop/RELEASE/releasing.md) |
| Design choice across apps | [`GLOBAL/architecture-principles.md`](GLOBAL/architecture-principles.md) | [`updating-documents`](../_sop/AGENT/updating-documents.md) |

Before a release, read [`../docs/pending-changes.md`](../docs/pending-changes.md): some fixes here are not live yet.

## Quick lookups

| Question | Answer is in |
| --- | --- |
| What is FCTRIPS, and what is out of scope? | [`GLOBAL/project-overview.md`](GLOBAL/project-overview.md) |
| Two documents disagree. Which wins? | [`GLOBAL/source-of-truth.md`](GLOBAL/source-of-truth.md) |
| Every API route | [`../docs/api/endpoints.md`](../docs/api/endpoints.md) |
| Every stored field | [`../docs/architecture/data-model.md`](../docs/architecture/data-model.md) |
| Lead statuses and moves | [`../docs/domain/state-machines.md`](../docs/domain/state-machines.md) |
| Quotations, bookings, invoices, job codes | Not defined anywhere. [`../docs/domain/domain-model.md`](../docs/domain/domain-model.md) lists them as unknown |
| What nobody has decided | [`../docs/requirements/open-questions.md`](../docs/requirements/open-questions.md) |

`context/` holds facts, `docs/` explains the design, `_sop/` gives steps.
