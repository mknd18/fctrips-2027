# ADR-0003: The worker runs inside the API until there is a reason to split

- **Status:** Proposed. Needs Mukesh
- **Date:** 2026-12-23
- **Requirements:** WRK-01

**Context.** The brief of 23 December 2026 lists `website`, `api` and `crm` as the apps in sections 1 and 6, and `erp`, `api` and `worker` in section 31. Today the worker is part of the API process.

**Options.**

1. Keep it inside the API. Nothing to deploy. A heavy job can slow requests, and a crash stops both.
2. The same code, started as a second PM2 process. Separate failures. One more process on a shared server.
3. A new `apps/worker`. Fully separate, but it needs the models, config and templates, so a shared package too.

**Decision.** Option 1 now. Move to option 2 when any of these is true: jobs other than email exist, more than one API process runs, or a job blocks requests. Option 3 only if option 2 is not enough.

**Why.** The only job is a short email. A new app would copy or share most of the API for no gain today.

**Consequences.** Do not raise the number of API processes without revisiting this. Keep queue code in `apps/api/src/queues/` and free of Express, so that option 2 is a new start file and little else.
