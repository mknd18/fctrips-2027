# Adding a package

Every package, including trade fairs, belongs at `/package/[slug]` and is stored through the API. No page file is needed for a new package.

**Trade fairs:** until the CRM exists, edit `apps/api/data/tradefairs/packages.json`, then send it with `save-packages.mjs` from that folder. The site lists a published fair, and hides it after it ends. A fair without a published package is listed from `apps/website/constants/tradeFairs.ts`.

## 1. Get the facts from the person

Ask once, in one list, for whatever is missing. Never fill these in yourself.

- Title (up to 100 characters; it becomes the web address), nights, destination
- Price and currency, and what "starting from" is based on
- Day-by-day itinerary, inclusions, exclusions, terms
- Trade fair: exact dates, city and venue, and whether the entry pass and visa help are included

You may draft the summary text and SEO fields from those facts.

## 2. Write the JSON

Copy the closest file in `apps/api/data/final/` (for example `package-georgia.json`) and check each field against `createPackageValidationSchema` in `apps/api/src/dto/package.dto.ts`.

| Field | Value |
| --- | --- |
| `packageCategory` | `{ "name": "leisure", "grouping": "individual" }`. The allowed values are in [`../../context/PACKAGES/package-model.md`](../../context/PACKAGES/package-model.md) |
| `price` | `{ "listPrice": 119500, "currency": "INR" }`. A number, with no commas |
| `destination` | The id of an existing destination. Create that first if there is none |
| `excerpt`, `seoDescription` | Up to 200 characters |
| `seoTitle` | Up to 100 characters |
| `status` | `draft` until the person approves it |

## 3. Save and check

1. On a local API, `POST /api/v1/package` as an `admin`. If a second draft is refused, your database needs the step under "Packages" in [`../../context/known-issues.md`](../../context/known-issues.md).
2. The page shows published packages only. Publish locally and open `/package/<slug>`. Check the price, itinerary, image and page title.
3. Give the person the JSON to approve. Saving it to the live API is their step, or yours only when they ask.

## 4. Link to it

The sitemap lists every published package by itself. Add it to the navbar if the person wants it there.
