---
id: DOC-REQ-SOURCES
status: Review of 2026-12-23. Add a row when a new conflict appears
load_when: [two sources disagree; asking where a requirement came from]
verified: 2026-12-23
---

# Source Review

## What exists

| Topic | Source used | How strong |
| --- | --- | --- |
| Goal, contact details, stack | Project goal and brief by Mukesh, 23 December 2026 | Authoritative |
| Database, CRM is a new build, CRM not approved to start | Decisions of 22 December 2026 recorded in these documents | Authoritative |
| Business terms | The three policy pages in `apps/website/app/(root)/` | Published, so authoritative until changed |
| Products | `package.model.ts`, `package.dto.ts`, sample JSON in `apps/api/data/`, trade fair lists | Structure is strong. Prices and dates are weak |
| Domain and API | `apps/api/src/` | Authoritative for today |
| Website and its design | `apps/website/`, `todo.md` | Authoritative for today |
| Worker, security, deployment | `apps/api/src/queues/`, middlewares, PM2 and Nginx files | Strong for code. The server itself was not checked |
| CRM | `lead.model.ts`, one sentence in the goal | **Thin.** No screens, roles or stages from Mukesh |
| Testing | None | Missing |

**Not found:** SRS, questionnaires, research notes, product specifications. The brief says they exist. If they do, they are not in this folder.

**Weak or dead:** `apps/api/data/postControllerOld.txt`, `package model.txt`, `post api.md` (early drafts); `enquiry.model.ts`, `enquiry.controller.ts`, `lead.constants.ts` (unused code); `docs/security/user-access-review-2026-11-03.md` (a title with no content, and a check date of 2027).

## Conflicts

| No. | Conflict | Handled as | State |
| --- | --- | --- | --- |
| C-01 | The brief names the apps website, api, crm (sections 1, 6) and erp, api, worker (section 31) | website, api, crm. The folders Mukesh made say `CRM` and `PACKAGES` where the brief says `ERP` and `PRODUCTS` | Settled for `erp`. Worker: ADR-0003, open |
| C-02 | `/fctrips-2017` and `/fctrips-2027` | 2027, the real folder | Settled |
| C-03 | The brief mentions Job Code, Production, manufacturing rules, inventory and foreign keys | No source connects them to a travel company. Not modelled. General advice on numbering is in `concurrency-strategy.md` | REQUIRES_CONFIRMATION |
| C-04 | PostgreSQL 18 in an old plan, MongoDB in the code | MongoDB | Settled, ADR-0001 |
| C-05 | The brief calls RBAC, row visibility, audit, state machines and locking "established". The code has only an admin check | Goals, not present features | Settled, ADR-0005 to 0007 |
| C-06 | Registered name: "First Choice Trips PVT. LTD." or "FCTRIPS PVT LTD" | Nothing changed | REQUIRES_CONFIRMATION |
| C-07 | Address and phone differ between the website config and the API config | The website's match the goal | Settled. The API code still needs the fix |
| C-08 | `/packages/…` in `todo.md`, `/package/[slug]` in the goal and code | `/package/` | Settled |
| C-09 | Cancellation page: day 30 is in the 50% and 75% bands, day 15 in the 75% and 100% bands | No code may calculate it | REQUIRES_CONFIRMATION |
| C-10 | Terms page: bookings are made via the website. The website cannot take a booking | Booking is out of scope | REQUIRES_CONFIRMATION |
| C-11 | MICE is a business line. The API has `corporate` and no `mice` | `corporate` as a guess | REQUIRES_CONFIRMATION |
| C-12 | Two trade fair lists, 6 and 10 fairs. Four have ended | See `context/PACKAGES/trade-fairs.md` | Fixed in code 2026-12-23 |
| C-13 | Thailand is 39,500 on the home page and 39,900 in the sample JSON | The live database was not checked | REQUIRES_CONFIRMATION |
| C-14 | A lead note is limited to 500 characters in the request and 1,000 in the model. Priority is a number in the model and words in an unused enum | Smaller limit; priority open | Decide with the CRM |
| C-15 | Two PM2 files start the API under different names and modes | Unknown which is live | REQUIRES_CONFIRMATION |
| C-16 | Two lockfiles in `apps/api` with different Express versions | pnpm, with one `pnpm-lock.yaml` in the main folder | Settled 23 December 2026 |
| C-17 | `todo.md` marks tasks DONE with unticked boxes, and WEB-01 is only partly done in code | The code wins: `docs/traceability.md` | Settled |
