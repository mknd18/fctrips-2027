# Company facts

First Choice Trips, brand name **FCTRIPS**, established 2025. Write the brand in capitals.

**Registered name: REQUIRES_CONFIRMATION.** The project brief says "First Choice Trips PVT. LTD." The cancellation page and the API config say "FCTRIPS PVT LTD". Do not change legal text until Mukesh confirms.

## Contact details

The live values are in `apps/website/app.config.ts`. Read them from there in code.

- Email connect@fctrips.com. Phone and WhatsApp +91 8585900065
- 204, DDA 1, District Centre, Janakpuri, Delhi, India 110058
- The Jaina Tower II address and the phone number in `apps/api/src/config/config.ts` are **old**. Replace them wherever a task touches them.

## What it sells

| Line | `packageCategory.name` in the API | On the website today |
| --- | --- | --- |
| Leisure | `leisure` | `/package/[slug]`, from the API |
| Trade fairs | `tradefair` | Hardcoded cards: [`../PACKAGES/trade-fairs.md`](../PACKAGES/trade-fairs.md) |
| MICE | `corporate` (**GUESS**: the API has no `mice` value) | Mentioned in text only |

Package fields, prices and codes: [`../PACKAGES/package-model.md`](../PACKAGES/package-model.md).

## Published commercial terms

These are promises to customers. Quote them from the page, never from memory, and never reword them without approval.

- **Cancellation:** `app/(root)/cancellation-policy/page.tsx`. The booking amount is not refundable. Charges are 50%, 75% or 100% by days before the trip. **The page puts day 30 and day 15 in two bands each**, so do not write code that calculates a charge until Mukesh says which band applies.
- **Payment and prices:** `app/(root)/terms-and-conditions/page.tsx`. Prices are per person, in INR, and may change without notice. A booking is confirmed by the booking amount and a written confirmation.
- **Personal data:** `app/(root)/privacy-policy/page.tsx`.

## Words to use

- **Package**: something FCTRIPS sells. Not "product" or "tour item".
- **Enquiry**: what a visitor sends. **Lead**: the same record once staff work on it. The route is `/enquiry` and the model is `Lead`.
- **Destination**: a place with its own content. Every package belongs to exactly one.
- **Trade fair**: two words in text, `tradefair` in code.
- **Staff**: a user who is `admin`, `manager`, `editor` or `worker`. The `worker` role is a person, not the background worker.
