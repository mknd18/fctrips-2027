# AGENT.md: rules for every agent and developer

This is the canonical rule file. `CLAUDE.md` and `AGENTS.md` only point here. If another instruction file disagrees with this one, this one wins. The person's own request wins over both.

## What this is

FCTRIPS (First Choice Trips) is a travel company in Delhi, India, established in 2025. It sells leisure, trade fair and MICE (corporate) packages worldwide. The platform lets visitors find packages and enquire, and will let staff manage packages and leads.

| App | What it does | State |
| --- | --- | --- |
| `apps/website` | Public site, fctrips.com, port 4100. Next.js 16 | In code |
| `apps/api` | REST API at `/api/v1`, port 4101. Express 5, MongoDB, Redis, BullMQ | In code |
| `apps/crm` | Staff CRM and CMS. Next.js 16 | **Not built, not approved to start** |

There is no ERP and no separate worker app. The email worker runs inside the API.

## Today and target are different

Write code for **today's** stack. RBAC beyond `admin`, row-level visibility, audit events, optimistic locking, state machines and Socket.IO are approved goals that the code does **not** have yet. `docs/architecture/system-architecture.md` lists the gap. Do not add one of them, a major upgrade or a shared `packages/` folder as a side effect of another task.

## Which source wins

1. Mukesh's current request, then their recorded decisions: `docs/decisions/` with status Accepted
2. `context/` and `docs/` text marked confirmed
3. The code
4. Text marked PROPOSED or GUESS

The code always wins on **how things work today**. The list above decides **how things should work**. When two sources disagree, record it in `docs/requirements/source-review.md`. Do not quietly pick one. Details: `context/GLOBAL/source-of-truth.md`.

## Load only what you need

1. Find your task in `context/README.md`. It names one or two context files and one procedure. Most tasks need nothing else.
2. Open the code you will change and one similar existing file. Copy its pattern.
3. Search before reading. Read a large file by line range.
4. Open a file in `docs/` only when the context file sends you there or the task changes the design.
5. **Never load:** `apps/api/logs/` (9 MB, holds customer data), `apps/api/dist/`, `node_modules/`, `.next/`, lockfiles, `*.tsbuildinfo`, `apps/api/data/postControllerOld.txt`. Open one file at a time from `apps/api/data/`.

## Fixed here, not live yet

Fixes for enquiries, packages, trade fairs, login and server config were added to this folder on 23 December 2026. The live server does not have them. Before a release, follow `docs/pending-changes.md`. Where another document says one of these is broken or pending, the code wins: correct the document.

## Rules

**Code**
- Make the smallest correct change. Leave unrelated files and commented-out code alone. Ask before adding a dependency.
- TypeScript strict, no new `any`. Reuse the enums in `apps/api/src/constants/application.ts`. More: `_sop/DEVELOPMENT/development-standards.md`.
- Company name, phone, email, address and social links come from `apps/website/app.config.ts` or `apps/api/src/config/config.ts`. Never hardcode them in a page.

**API**
- The API owns business rules, validation and permissions. The website and CRM may check input for a better form, but the API decides.
- `/api/v1` is used by the live site. Add fields and routes freely. Do not rename or remove any without changing every caller in the same task.

**Database**
- MongoDB for every app. Mukesh decided this on 22 December 2026. No second database and no SQL layer.
- Only the API talks to MongoDB, Redis or the queue. MongoDB does not check references, so the API must.
- Keep a change inside one document where possible. Never pass a request object into a query.

**Worker**
- Slow or outside work, such as email, goes through a queue. Business rules stay in the API, never in a job handler. A job must be safe to run twice.

**CRM workflows**
- A status changes only through a transition the API allows, and the change and its log entry are saved together. Which transitions and roles apply is still open.

**Security**
- Never print, copy or commit a password, token or connection string. Never open a `.env` or `.env.ecosystem` file, or `private-files/`, which holds old copies with passwords. The variable names are in `context/`.
- Every route that changes data or returns customer data needs `authenticateUser` and `authorizeRoles`. Public exceptions today: the login and account routes, `POST /enquiry` and `POST /newsletter`.
- Leads hold names, phones, emails and locations. Do not log them, put them in test files, or return them from a public route.

## Never guess

Stop and ask, or leave a marked gap (`UNKNOWN`, `TBD` or `REQUIRES_CONFIRMATION`), for:

- prices, trade fair dates, venues, inclusions, visa or cancellation terms
- customer numbers, ratings, testimonials or team details
- who may do what in the CRM, and which lead statuses staff use
- entities the source does not contain, such as quotations, bookings, invoices or job codes
- anything that touches production: deploying, live data, DNS, or the server

Open questions are in `docs/requirements/open-questions.md`. Check there first, and add yours. If an unknown does not block the task, carry on and state the assumption.

## Decisions and documents

- A choice that changes an app boundary, the stack, stored data shape, security or the API contract needs a decision record: `docs/decisions/README.md`. Write it as Proposed. Only Mukesh makes it Accepted.
- `_sop/AGENT/updating-documents.md` says which files each kind of change must update. State a fact in one place and link to it.

## Done means

1. In each app you changed, `pnpm typecheck` and `pnpm lint` pass. On 23 December 2026 neither app had an error, so a new error is yours. The website has 6 known lint warnings.
2. You ran the changed path, or you say plainly that you did not. If you changed the API, run `pnpm test` in `apps/api` too.
3. Documents that describe what you changed are correct. If you edited any, `node scripts/check-docs.mjs` passes. If you fixed an entry in `context/known-issues.md`, you deleted it.
4. Your summary says what changed, what you checked, and what you assumed.
