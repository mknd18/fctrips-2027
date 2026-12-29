# Trade fairs

**Target (accepted):** a trade fair is a package with category `tradefair`, at `/package/[slug]`. [ADR-0008](../../docs/decisions/0008-trade-fairs-are-packages.md)

**Today:** the home page and `/tradefair` show published `tradefair` packages from the API, and hide a fair after its last day. A fair that is not published yet comes from `apps/website/constants/tradeFairs.ts`: its card leads to `/tradefair`, and Enquire opens the contact form with the fair's name filled in. Publishing a package with the same slug or fair name replaces that card. Mukesh wants the home page section to stay. This is not live yet: [`../../docs/pending-changes.md`](../../docs/pending-changes.md).

The fairs below are in `apps/api/data/tradefairs/packages.json`, and in `constants/tradeFairs.ts`. Change a date or price in both. Sign China, APPP EXPO and Canton Fair are **complete**, from the brochures Mukesh sent on 24 December 2026. The other four are drafts until the details under "TBD" are filled in.

To save them, then publish the complete ones: `node save-packages.mjs --publish canton-fair,appp-expo,sign-china-dpes-guangzhou` in that folder. It adds the China destination first if there is none. The account and address it needs are at the top of the script.

## The seven fairs

| Fair | City | Dates | From, INR |
| --- | --- | --- | --- |
| Sign China & DPES | Shenzhen, Guangzhou | 21-27 Feb 2027 | 1,18,499 |
| APPP EXPO | Shanghai | 3-6 Mar 2027 | 1,19,500 |
| CAC China | Shanghai | 24-26 Mar 2027 | 1,15,000 |
| Chinaplas | Shenzhen | 13-16 Apr 2027 | 1,15,000 |
| Canton Fair 2027 | Guangzhou | 15-19 Apr 2027 | 1,28,499 |
| China Glass | Beijing | 24-27 May 2027 | 1,15,000 |
| Rubber Tech China | Shanghai | 22-24 Sep 2027 | 1,15,000 |

The old cards said the price covers return flights, hotel, visa assistance, fair entry, airport transfers and a local guide. Dates and prices are copied from the site, not checked with the organisers.

## Problems to know about

- `todo.md` writes the address as `/packages/canton-fair`. The project goal and the code use `/package/`. Use `/package/`.
- `todo.md` task WEB-07 names a third new fair with details "TBD".

## Canton Fair prices, from Mukesh on 26 December 2026

With flights: from 1,28,499. Without flights: 4 nights 68,999, 5 nights 84,900. The brochure also has a 6-night plan at 82,999, with no day-by-day plan, so it is not on the page. Never put the company's bank details on a page.

The fair entry pass is included in Sign China & DPES, APPP EXPO and Canton Fair (Mukesh, 26 December 2026).

## Hotel names stay private, from Mukesh on 28 December 2026

Never put a hotel's name or street address in a trade fair package, including the `stay` list, which the public API returns. Write "Accommodation in a 5-star premium property" as the stay. The names are in the brochures.

Some stays are 4-star, and say so: Guangzhou and Hong Kong in Sign China & DPES, and Hong Kong in Canton Fair.

## Waiting on Mukesh

- **CAC China, Chinaplas, China Glass, Rubber Tech China:** nights, departure city, day-by-day plan, hotel, exclusions, description.
- **Air India times:** AI-314 leaves at 22:40 in February and 22:10 in April, by the brochures.
