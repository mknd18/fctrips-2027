# Skill: frontend and CRM interface

**Purpose.** Build a screen that matches the site and works for everyone.

**Inputs.** The task the person does on it, the data, and the approved text.

**Context.** [`website-overview.md`](../../context/WEBSITE/website-overview.md) for patterns and colours. For the CRM, [`crm-architecture.md`](../../docs/crm/crm-architecture.md).

**Procedure.** [`website-pages.md`](../../_sop/WEBSITE/website-pages.md). Look in `components/ui/` and the nearest area folder before writing a component. Decide:

- **Server or client?** Server, unless it needs state or a browser feature. Keep the client part small.
- **What are the other states?** Loading, empty, error, and in the CRM no permission and changed by someone else.

**Rules.** Theme class names, not hex colours. Every input has a label, every image has `alt`. Everything works by keyboard. No effect that only copies state.

**Validation.** 375 px and 1280 px wide, no sideways scroll, long names and missing images, keyboard only.

**Output.** The screen, and what you looked at to check it.

**Stop when.** The design needs a new dependency, or data the API does not return.
