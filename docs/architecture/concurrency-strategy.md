---
id: DOC-ARCH-CONCURRENCY
status: Today verified from code; Target proposed
load_when: [two people can edit the same record; queues, retries, duplicate submits]
verified: 2026-12-22
---

# Concurrency Strategy

## Today

| Case | What happens | Source (`apps/api/src/`) |
| --- | --- | --- |
| Two edits to one record | Last write wins, no warning | `controllers/*.controller.ts` |
| Same form sent twice | Two leads, two emails | `controllers/lead.controller.ts` |
| Same newsletter email twice | Unique index refuses it; the API returns 500 | `models/subscribe.model.ts` |
| Several writes in one request | No transactions. Comments saying "with transaction support" are wrong | `controllers/` |
| Lead saved but queue fails | Lead stays, no email, visitor sees an error | `controllers/lead.controller.ts` |
| Role change or block | Can take 15 minutes, because users are cached in memory | `middlewares/auth.middleware.ts` |

An earlier version tried transactions and failed because MongoDB was not a replica set (log).

### Email queue

`queues/emailQueue.ts`, `queues/emailWorker.ts`: 3 attempts, exponential wait from 1 second, 5 jobs at once. Completed jobs are kept 1 hour (at most 100), failed jobs 24 hours.

A Gmail failure reaches the queue, which tries up to 3 times.

Shutdown closes HTTP, queue, worker, Redis, then MongoDB (`server.ts`).

## Target (proposed)

The goal is accepted, the method is proposed: [ADR-0005](../decisions/0005-concurrency-control.md).

1. **Edits:** a `version` number on editable documents, checked in the update filter and raised by the same update. No match means 409, and the CRM asks the user to reload.
2. **Leads:** save the lead, its first log entry and an "email not sent yet" marker in one document, which MongoDB writes in one step. A worker sends the email, clears the marker, and retries any lead still marked.
3. **Repeat submits:** the form sends an `Idempotency-Key`; the API returns the first result again.
4. **Assignment:** set the assignee only if the version still matches, so two people cannot claim one lead.
5. **Several documents at once:** design so one document is enough. MongoDB transactions need a replica set; whether the live server is one is unknown.
6. **Email:** let send errors reach BullMQ so its retries work. Done 2026-12-23.
7. **More than one API process:** move the user cache to Redis and add the Socket.IO Redis adapter first.

## Identifiers and other cases

| Case | Rule |
| --- | --- |
| Slug | The unique index is the guard, not a check before saving. A duplicate returns 409 |
| Unique email or name | Same. Map MongoDB error 11000 to 409 |
| Sequential number, such as a future lead or booking number | **None exists, and no source asks for one.** If added: one counter document raised with an atomic `$inc`, a unique index on the field, never reused, never edited. Gaps are allowed |
| References | MongoDB has no foreign keys. Check the target on write, and refuse to delete something in use |
| Status move | The update filter holds the expected current status and version |
| Jobs | Give a job a fixed `jobId`, such as `enquiry:<leadId>`, so adding it twice makes one job |
| Stock or allotment, such as fair passes or hotel rooms | Not modelled. If added, reduce the number in one conditional update that fails at zero |
