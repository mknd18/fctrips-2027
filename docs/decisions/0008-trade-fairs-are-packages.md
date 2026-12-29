# ADR-0008: Trade fairs are packages

- **Status:** Accepted. Mukesh set the address in the project goal, and stage 2 of the plan was approved for building
- **Date:** 2026-12-22
- **Requirements:** SITE-02

**Context.** Trade fair trips are typed into two website files, with no page of their own. An empty `tradefair.model.ts` suggests a separate model was once planned.

**Options.** A separate trade fair model and pages at `/tradefair/[slug]`. A package with extra fields at `/package/[slug]`.

**Decision.** A trade fair is a package with category `tradefair` and a `tradeFair` block for the fair's name, dates, city, country, venue and region. `/tradefair` is only a list.

**Why.** It is sold, enquired about and managed like any package, so one form, one page and one lead flow serve both.

**Consequences.** In the code since 2026-12-23, not live. One package has one fair; a trip to two fairs would need a change. `todo.md` says `/packages/…`, which is a slip.
