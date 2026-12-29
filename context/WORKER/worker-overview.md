# Background work

One BullMQ queue, `emailQueue`, and one worker, both inside the API process (`apps/api/src/queues/`). There are no scheduled jobs.

- To send an email, call `addEmailQueue({ type, data })`. Never send from a controller.
- Types: `welcome`, `verification`, `resetPassword`, `contact`, `enquiry`, `default`. Templates and their types are in `utils/emailTemplates.ts`.
- 3 attempts, waiting 1 then 2 seconds. 5 jobs at once. Failed jobs are kept 24 hours, then lost.
- A Gmail failure is thrown on purpose, so the queue tries again. Do not catch it in `services/email.service.ts`.
- **Queue code logs whole jobs**, with customer details and reset links. Do not copy that logging.
- The queue needs `maxRetriesPerRequest: null` on the Redis client, which it shares with login.

Business rules do not go in a job. The API decides and saves first, then queues. Design, retries and dead jobs: [`../../docs/worker/worker-architecture.md`](../../docs/worker/worker-architecture.md).
