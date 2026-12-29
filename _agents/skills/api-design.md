# Skill: API design

**Purpose.** Add a route that is safe by default and does not surprise its callers.

**Inputs.** The caller, the action, who may do it, and what comes back.

**Context.** [`api-overview.md`](../../context/API/api-overview.md), and [`api-conventions.md`](../../docs/api/api-conventions.md) for shapes and codes.

**Procedure.** [`changing-the-api.md`](../../_sop/API/changing-the-api.md). For more than a small route, fill in [`API-ENDPOINT.md`](../../_templates/API-ENDPOINT.md) first. Decide:

- **Public or not?** Not, unless a visitor needs it.
- **Action or edit?** A business action, such as assigning a lead, gets its own route. A general `PUT` hides rules.
- **What if it is sent twice?**
- **What is the least it can return?**

**Rules.** Build the response field by field. Map duplicates to 409, not 500. Never trust a status, role or price from a public caller.

**Validation.** Calls with good input, bad input, no token, wrong role and unknown id all answer as designed.

**Output.** The route and its row in `endpoints.md`.

**Stop when.** Access is undecided, or an existing caller would break.
