# Which source wins

| Rank | Source | Where |
| --- | --- | --- |
| 1 | What Mukesh says or confirms, with a date | The request; `docs/decisions/` with status Accepted |
| 2 | Company, package and commercial facts | `context/DOMAIN/`, `context/PACKAGES/`, and the published policy pages they name |
| 3 | Confirmed parts of the design | `docs/`, where the text or front matter does not say PROPOSED |
| 4 | Existing code | `apps/` |
| 5 | Old notes and sample data | `apps/api/data/`, `todo.md` |
| 6 | Suggestions | Anything marked PROPOSED, GUESS or (guess) |

**One exception:** the code is the authority on how the system behaves **today**. A document that describes today and disagrees with the code is wrong. Fix it in the same change.

## Markers

| Marker | Meaning |
| --- | --- |
| PROPOSED | A design nobody has approved. Do not build on it without asking |
| GUESS | Inferred by an agent |
| UNKNOWN | No source has it |
| TBD | Known to be needed, and waiting for someone |
| REQUIRES_CONFIRMATION | Sources conflict or are weak. Ask before relying on it |

Remove a marker only when Mukesh confirms, and write the date.

## When sources conflict

1. Use the higher rank for the work in hand.
2. Add a row to the conflict table in [`../../docs/requirements/source-review.md`](../../docs/requirements/source-review.md).
3. If it changes the architecture, write a decision record. If Mukesh must choose, add it to [`../../docs/requirements/open-questions.md`](../../docs/requirements/open-questions.md).

## One home for each fact

| Fact | Home |
| --- | --- |
| Phone, email, address, social links | `apps/website/app.config.ts` |
| Enum values and page limits | `apps/api/src/constants/application.ts` |
| Fields and limits of a request | `apps/api/src/dto/` |
| Stored fields and indexes | `apps/api/src/models/` |
| Package content and prices | The database, entered through the API |
| Cancellation, refund and payment terms | `apps/website/app/(root)/cancellation-policy/` and `terms-and-conditions/` |
