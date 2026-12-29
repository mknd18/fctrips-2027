---
id: DOC-DB-SCHEMA-STRATEGY
status: PROPOSED
sources: [apps/api/src/models, docs/database/mongodb-changes.js]
load_when: [changing a model, an index or stored data]
verified: 2026-12-22
---

# Schema Strategy

## 1. Where the schema comes from

The Mongoose models. `docs/architecture/data-model.md` describes them as they are today.

## 2. Planned model changes

Set B in `docs/pending-changes.md` (in the code since 2026-12-23) contains the package `images`, `tradeFair`, `slug` and publish-check changes, and the slug index changes. The rest is not written yet.

| Model | Change |
|---|---|
| package | `images: { type: [String] }` (today it says `types`, so photos are lost) |
| package | add `tradeFair { fairName, startsOn, endsOn, city, country, venue, region, exhibitorsNote }` |
| package | add `previousSlugs [String]`, `version`; accept `slug` in the API |
| package | require excerpt, content, nights and itinerary only when published; destination is always required |
| package, destination, post | remove `unique` and `index` from `slug`, and the `{slug, isDeleted}` index |
| lead | add `nextFollowUpAt`, `lostReason`, `closedAt`, `version`; email optional if there is a phone |
| user | store hashes of invite, verify and reset tokens |
| media (new) | path, alt, mimeType, bytes, width, height, uploadedBy |

`enquiry.model.ts` is unused. `newsletter.model.ts` and `tradefair.model.ts` are empty.

## 3. Change rules

- Index and data changes are scripts that can be run twice, with a preview mode. See `docs/database/mongodb-changes.js`.
- Order: back up, deploy the corrected models, preview, apply. With the old models running, Mongoose recreates the old indexes.
- Add a field first, switch the code, remove the old field later.
- Test on a copy of production data before running on production.
