---
id: DOC-TRACE
status: Living. Update it when a requirement is added, built or released
load_when: [starting or finishing a feature; asking what is built]
verified: 2026-12-23
---

# Traceability

Requirement → design → code → test → state. Fixes that are in code but not live are in [`pending-changes.md`](pending-changes.md). "In code" means the code is in this folder. The live site was not checked. Test kinds are described in [`testing/testing-strategy.md`](testing/testing-strategy.md).

## Platform

| ID | Requirement | Source | Design | Code | Test | State |
| --- | --- | --- | --- | --- | --- | --- |
| PLT-01 | Website, CRM and API | Goal | `architecture/system-architecture.md` | `apps/` | | CRM not built |
| PLT-02 | REST API v1 holds the rules | Goal, brief 1 | ADR-0002 | `apps/api` | API | In code |
| PLT-03 | MongoDB | 2026-12-22 | ADR-0001 | `apps/api/src/models` | | In code |
| PLT-04 | Redis 7 and BullMQ 6 | Goal | `worker/worker-architecture.md` | `apps/api/src/queues` | Worker: none | BullMQ 6 in code, not live. Redis version on the server unknown |
| PLT-05 | Socket.IO for live CRM features | Goal, brief 20 | `crm/crm-architecture.md` | None | None | Not started |

## Website

| ID | Requirement | Source | Design | Code | Test | State |
| --- | --- | --- | --- | --- | --- | --- |
| SITE-01 | Package page at `/package/[slug]` | Goal | `website/website-architecture.md` | `app/(root)/package/[slug]/page.tsx` | By hand | In code |
| SITE-02 | Trade fairs at `/package/[slug]` | Goal | ADR-0008 | `components/tradefair/`, `components/home/TradeFairPackages.tsx` | API | In code, not live. Details missing, Q-11 |
| SITE-03 | Visitors can enquire | Goal | `architecture/data-flow.md` | `QuickEnquiryForm.tsx`, `ContactForm.tsx`, API `/enquiry` | API, browser: none | In code. Contact form not live yet |
| SITE-04 | Newsletter sign-up | Code | `architecture/data-flow.md` | `app/actions/newsletterAction.ts` | None | In code. Nothing is sent |

## CRM, CMS and leads

| ID | Requirement | Source | Design | Code | Test | State |
| --- | --- | --- | --- | --- | --- | --- |
| CRM-01 | Staff create and update packages | Goal | `crm/crm-architecture.md` | API `/package` | API | API only, `admin` |
| CRM-02 | Staff manage leads | Goal | `crm/workflow-architecture.md` | `lead.model.ts` | None | Not started |
| CRM-03 | Lead and content status moves | Brief 1, 22 | `domain/state-machines.md` | Enums only | None | Q-04 |

## Data, security, audit, worker

| ID | Requirement | Source | Design | Code | Test | State |
| --- | --- | --- | --- | --- | --- | --- |
| SEC-01 | Server-enforced roles | Brief 1, 21 | ADR-0006 | `auth.middleware.ts` | `api/authentication-testing.md` | `admin` check only, Q-02 |
| SEC-02 | Row-level visibility | Brief 1, 21 | ADR-0006 | None for leads | None | Q-03 |
| SEC-03 | Secrets out of the repository | Brief 21 | `architecture/security-architecture.md` | Three files, see there | | In code. **Passwords must also be changed on the server** |
| AUD-01 | Audit of staff changes | Brief 1, 21 | ADR-0007 | `logs` field, unused | None | Not started |
| DAT-01 | Optimistic locking | Brief 1, 22 | ADR-0005 | None | None | Not started |
| DAT-02 | Safe multi-step operations | Brief 1, 22 | ADR-0005 | None | None | One-document design. Not needed yet |
| WRK-01 | Retries, dead jobs, repeat safety | Brief 23 | ADR-0003, `worker/worker-architecture.md` | `queues/` | None | Retries in code. Rest not started |
| AI-01 | Rules independent of one AI tool | Brief 5 | ADR-0004 | `AGENT.md`, `context/`, `_sop/`, `_agents/` | `scripts/check-docs.mjs` | Done |
| AI-02 | Load little context per task | Brief 16 | ADR-0004 | `context/README.md` | `scripts/check-docs.mjs` | Done |

## CRM plan (five stages)

Stages 1 (API faults) and 2 (trade fair pages) are in this folder since 2026-12-23 and not live. Stages 3 to 5, the CRM itself, are not approved.

## Website tasks in `todo.md`

| Task | What the code shows |
| --- | --- |
| WEB-01 Office address | Partly done. The old one remains in `app/(root)/page.tsx`, `app/(root)/package/[slug]/page.tsx` and `apps/api/src/config/config.ts` |
| WEB-02 About page numbers, WEB-03 Team, WEB-04 Gallery | Done |
| WEB-05 APPP EXPO, WEB-06 Canton Fair | Cards done. Package pages: waiting for details |
| WEB-07 Third package | Waiting for its name and details |

Open decisions: [`requirements/open-questions.md`](requirements/open-questions.md).
