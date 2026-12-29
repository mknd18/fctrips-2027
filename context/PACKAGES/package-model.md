# Packages

The authority for package rules. Other files link here and do not repeat it. Field limits are in `apps/api/src/dto/package.dto.ts`, stored fields in `apps/api/src/models/package.model.ts`.

## Classification

| Field | Values | Meaning |
| --- | --- | --- |
| `packageCategory.name` | `leisure`, `tradefair`, `corporate`, `educational` | The business line |
| `packageCategory.grouping` | `individual`, `group`, `fixed departure` | How it is sold |
| `destination` | One destination id, required | Where it goes. `destinationType` is `india` or `world` |
| `tags` | Tag ids | Themes such as honeymoon |
| `label` | `trending`, `new`, `hot` | Badge |
| `template` | `default`, `expo`, `fd` | Meant to choose a layout. The website ignores it today |
| `status` | `draft`, `published`, `archived` | Only `published` is public |

An old note (`apps/api/data/package model.txt`) lists other types: romantic, family, honeymoon, adventure, cruise. The code does not have them. Use tags.

## Identity

- The id is MongoDB's `_id`. The public address is `/package/<slug>`, made from the title when the package is created.
- **There is no package code or job code.** No source defines one. If FCTRIPS uses codes on paper, ask before adding a field.
- A slug is a public link that search engines know. Do not change one on a published package.

## Price

- `price.listPrice` is a plain number, with `currency` (default `INR`), optional `discountedPrice` and `priceNote`. The website shows ₹1,19,500 style.
- "Starting from" prices are per person, normally on double or twin sharing. Say which in `priceNote`.
- `occupancyPrice` holds single, double and triple rates in the same shape.
- `offer` holds a named discount with dates. Nothing calculates with it.
- GST, TCS and visa costs appear only as text in `exclusions`. There is no tax logic.

## Duration and itinerary

- `durationNights: 5` is 5 nights and 6 days.
- `itinerary[]` has one entry per day: `day`, `title`, `description` (up to 750 characters), and optional `highlights`, `stay`, `meals`.

## Data in the repository

`apps/api/data/final/` and `package-data/` hold the JSON first used to create 7 leisure packages. They are samples. **The live database has the current text and prices.** To copy its published packages into your own database, run `copy-live-packages.mjs` in `apps/api/data/leisure/`. The home page shows prices typed into `components/home/PopularPackages.tsx`, and at least one (Thailand, 39,500) differs from the JSON (39,900).

## Never invent

Prices, dates, hotels, flights, inclusions, visa help, ratings. Ask once, in one list: [`../../_sop/WEBSITE/adding-a-package.md`](../../_sop/WEBSITE/adding-a-package.md).
