# Skill: website workflow design

**Purpose.** Get a visitor from arriving to a saved enquiry with the least effort.

**Inputs.** The visitor's goal, where they come from, and what staff need to reply well.

**Context.** [`website-overview.md`](../../context/WEBSITE/website-overview.md), and [`website-architecture.md`](../../docs/website/website-architecture.md) for the workflow table.

**Procedure.** [`website-pages.md`](../../_sop/WEBSITE/website-pages.md). Decide:

- **What is the one action on this page?**
- **Which fields are truly needed?** Each one loses visitors. The API needs name, email and phone.
- **What does the enquiry carry along?** The package or fair the visitor was reading about.
- **What do they see if the API is down?** Offer phone and WhatsApp.

**Rules.** Success is shown only after the API answers 201. Prices, dates and terms come from data or approved text. A page people search for has a title, description, canonical address and sitemap entry.

**Validation.** Do it on a phone width, end to end, and find the saved lead in the local database.

**Output.** The pages, and a changed row in the workflow table.

**Stop when.** A commercial fact or policy wording is missing.
