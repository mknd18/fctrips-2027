# Adding a background job

Facts: [`../../context/WORKER/worker-overview.md`](../../context/WORKER/worker-overview.md). Design: [`../../docs/worker/worker-architecture.md`](../../docs/worker/worker-architecture.md).

**First ask if it needs to be a job.** Use one for slow or outside work. If the caller needs the result, or it decides something, it belongs in the request.

## A new email

1. Add the type and its data to `EmailJobData` in `utils/emailTemplates.ts`, then the template, in HTML and plain text, and its `case`.
2. Take company details from `config.WEBSITE`. The address and phone there are old until fixed.
3. Save the record first. Then call `addEmailQueue`.
4. Check locally with a test inbox. Never send to a real customer.

## Any other job

1. Name it by what it does. Put only ids in its data.
2. Give it a `jobId` that is the same for the same work.
3. Let errors reach BullMQ, so that it retries. Do not catch and log.
4. Decide what happens after the last attempt, and who finds out.
5. Close it in `gracefulShutdown` in `server.ts` if it adds a queue or worker.
6. A repeating job uses BullMQ job schedulers, not `setInterval`.

## Check

Run it once and see the result. Run the same job twice and see one result. Make the outside service fail and see a retry. Read the log and find no personal data or secrets.
