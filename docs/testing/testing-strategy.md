---
id: DOC-TEST-STRATEGY
status: Today verified by running the checks; Target proposed
load_when: [writing a test; checking a change; preparing a release]
verified: 2026-12-23
---

# Testing Strategy

## Today

The API has 25 automated tests. The website has none. API results on 2026-12-24 and website results on 2026-12-23, after the fixes in [`../pending-changes.md`](../pending-changes.md):

| Check | `apps/api` | `apps/website` |
| --- | --- | --- |
| `pnpm typecheck` | Clean | Clean |
| `pnpm lint` | No errors, 3 console warnings in `save-packages.mjs` | No errors, 5 known warnings |
| `pnpm test` | 25 of 25 pass | None |
| `pnpm build` | Works | Works with the API running, on Next.js 16.5.3. Stops at `/blog` without it |

The Next.js 16 upgrade was checked against 15.5.31 with the real API, MongoDB 7 and sample data: 22 addresses gave the same status and text, and a package enquiry was saved.

## The API tests

`apps/api/tests/api.test.js` covers drafts, publishing, slugs, filters, trade fair details, login, registration, enquiries, failed emails, and that the API docs match the routes.

- Run `pnpm test` in `apps/api` with MongoDB and Redis running, on Node 22.
- It **empties** its own database, `fctrips-test`, and refuses a database whose name lacks `test`. It sends no email.

## What to check by hand

| Change | Check |
| --- | --- |
| API route | Valid input, invalid input (400), unknown id (404), no token (401), wrong role (403) |
| Login or roles | The table in [`../api/authentication-testing.md`](../api/authentication-testing.md) |
| Enquiry | With and without a package: the lead is saved, and the email job is queued |
| Page | Phone and desktop width, page title, images, and an unknown slug giving a 404 |

Never test against the live API, database or email account.

## Target (proposed)

1. Every API fix or new route adds a test to `apps/api/tests/api.test.js`.
2. Before the CRM goes live, test each role against each lead route, and two people editing one record.
3. Add one browser test that sends an enquiry from a package page and from the Contact page.
4. Run type check, lint and tests before each deploy. The project folder on Mukesh's Mac is not a git repository, so nothing can run them automatically yet.

5. Beyond these, use the layer table below. Do not add a test tool until a test needs it. The API tests use Node's built-in runner, so start there.

### Which test for which risk

| Layer | Use it for | State |
| --- | --- | --- |
| Unit | Pure rules: transition tables, permission checks, price and date formatting | None |
| API with a real local MongoDB and Redis | Every route: valid, invalid, 401, 403, 404, 409. Hooks, indexes and queries are covered here | 25 tests |
| Authorization | Each role against each staff route, and a hidden lead answering 404 | With the CRM routes |
| State machine | Every allowed move works, every other move returns 409 and changes nothing | With the CRM routes |
| Concurrency | Two updates with the same version: one succeeds, one gets 409 | With the CRM routes |
| Worker | A failed send is retried; the same job twice sends one email | A failed send is reported to the queue. Rest none |
| Browser, end to end | Enquiry from a package page and from Contact; CRM login, then one lead moved | None |
| Regression | Each fixed bug gets the test that would have caught it | Started |

### Business rules and their tests

| Rule | Test |
| --- | --- |
| Only published, undeleted content is public | API test on list, slug and `/list` |
| An enquiry is never lost, even if email or the queue fails | API test with the queue down: the lead exists |
| A visitor cannot set staff fields | API test: send `assigned`, expect it ignored |
| A slug is unique among live items | API test: a duplicate is refused |
| Register never returns a hash or code | API test on the response body |
| A status move is allowed, logged and versioned | State machine and concurrency tests |

How to write one: [`../../_sop/TESTING/writing-tests.md`](../../_sop/TESTING/writing-tests.md).

Never weaken or skip a test to make it pass.
