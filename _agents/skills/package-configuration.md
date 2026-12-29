# Skill: package configuration

**Purpose.** Enter or change what FCTRIPS sells without inventing any of it.

**Inputs.** Title, nights, destination, price and its basis, daily plan, inclusions, exclusions, terms. For a fair: dates, city, venue, entry pass and visa help.

**Context.** [`package-model.md`](../../context/PACKAGES/package-model.md), and [`trade-fairs.md`](../../context/PACKAGES/trade-fairs.md) for a fair.

**Procedure.** [`adding-a-package.md`](../../_sop/WEBSITE/adding-a-package.md).

**Rules.**

- Ask for everything missing in one list. You may draft the summary and search text from given facts.
- Nights, days and itinerary entries must agree: 5 nights is 6 entries.
- What the text promises must be in `inclusions`, and must not be in `exclusions`.
- A price says per person, and on what sharing basis.
- Never change the slug of a published package. Do not add a new field for a rule that fits an existing one.

**Validation.** It passes the Joi schema, and the page shows the right price, days and image.

**Output.** JSON as a draft, for approval.

**Stop when.** A price, date or inclusion is missing, or a fair has already ended.
