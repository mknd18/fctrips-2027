---
id: DOC-WORKER-ARCH
status: Today verified from code; Target proposed
load_when: [adding or changing a job; email not arriving; retries]
verified: 2026-12-23
---

# Worker Architecture

How to use the queue today: [`../../context/WORKER/worker-overview.md`](../../context/WORKER/worker-overview.md). Where the worker runs: [ADR-0003](../decisions/0003-worker-runs-inside-the-api.md).

## Boundary

| In the API request | In a job |
| --- | --- |
| Validate, check permission, save, choose what happens next | Slow or outside work: email, later image processing or page refresh |
| Queue the job after the save | Read the current record by id, do the work, record the result |

A job never decides a status, a price or a permission. If the queue is down, the save still succeeds.

## Today

One queue, one worker, 6 email types, 3 attempts, no schedule. Faults:

1. After the last attempt a job stays 24 hours, then disappears. Nobody is told.
2. Whole jobs, with customer details and reset links, are written to the logs.
3. A job that runs twice sends two emails.

## Target (proposed)

| Concern | Design |
| --- | --- |
| Repeat safety | A fixed `jobId`, such as `enquiry:<leadId>`, and a sent marker on the record that the job checks first |
| Retries | 5 attempts over about 15 minutes, because Gmail outages last longer than 3 seconds |
| Dead jobs | Keep failed jobs 30 days. After the last attempt, write a `lead` log entry and raise one alert |
| Recovery | A scheduled job finds leads with no sent marker older than 10 minutes and queues them again |
| Scheduled jobs | BullMQ job schedulers, defined in one file and registered at start. Never `setInterval` |
| Observability | Log job id, type, record id, attempt, duration. Watch the number waiting and failed |
| Data in a job | Ids only. The worker reads the rest |
| Secrets | Reset links are built in the worker from a stored token and never logged |

The numbers are starting points, not measurements.

**BullMQ 6** is in the code since 2026-12-23. It needs Redis 5 or newer and recommends 6.2. Redis 7 is the target. Check the version on the server before a release.
