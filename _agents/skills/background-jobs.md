# Skill: background jobs

**Purpose.** Move slow or outside work out of the request without losing or repeating it.

**Inputs.** What triggers it, what it does, what happens if it fails for a day.

**Context.** [`worker-overview.md`](../../context/WORKER/worker-overview.md), and [`worker-architecture.md`](../../docs/worker/worker-architecture.md) for a new kind of job.

**Procedure.** [`adding-a-background-job.md`](../../_sop/WORKER/adding-a-background-job.md). Decide:

- **Can it run twice?** It will. Give it a fixed `jobId` and a marker to check.
- **What is the record of truth?** The saved document, never the queue.
- **Who learns that it failed for good?**

**Rules.** Save, then queue. Ids in the data, not customer details. No business decision in a handler. Errors reach BullMQ.

**Validation.** One run, a double run, a failing service, and Redis down.

**Output.** The job, and a changed row in `worker-overview.md`.

**Stop when.** It needs its own process or a second queue service. That is a decision record.
