---
id: DOC-ARCH-DATA-MODEL
status: Today only, verified from code
load_when: [reading or changing stored fields; adding a collection or index]
verified: 2026-12-22
---

# Data Model Today (MongoDB)

Files are in `apps/api/src/models/`. Enums are in `apps/api/src/constants/application.ts`. All models have `createdAt` and `updatedAt`. **Bold** means required. MongoDB stays the database; planned changes are in `docs/database/`.

## Relations

```text
User ──< Post, Package, Destination   (author)
User ──< Lead                         (assigned, notes.author, logs.author)
Destination ──< Package ──< Lead
Tag >──< Post, Package, Destination
Category >──< Post
Destination ──< NewsletterSubscriber  (preferences.destinationSpecific)
```

Links are ObjectIds. MongoDB does not enforce them.

## Models

**User** `user.model.ts`: **fullname**, **email** (unique), **phone** {isoCode, countryCode, internationalNumber}, **timezone**, **password** (bcrypt, hidden from queries), **role**, accountConfirmation {status, token, code, timestamp}, passwordReset {token, expiry, lastResetAt}, lastLoginAt, **consent**, isBlocked.

**Package** `package.model.ts`: **title**, slug (unique), **excerpt**, **content**, **durationNights**, featuredImage, images, highlights[], **itinerary**[], inclusions[], exclusions[], termsAndConditions[], **packageCategory** {name, grouping}, price, occupancyPrice {single, double, triple}, offer, label, template, rating, stay[], flight[], tags[], **author**, **destination**, seoTitle, seoDescription, status, publishedAt, isDeleted, deletedAt.
- A price is {**listPrice**, discountedPrice, **currency** (default INR), priceNote}, stored as floating-point numbers.

**Destination** `destination.model.ts`: **name** (unique), **title**, slug (unique), **excerpt**, **content**, featuredImage, images[], highlights[], currency, weather, popularAttractions[], bestTimeToVisit, localLanguages[], localCuisine[], timeDifference, **location** {country, region, city, coordinates}, thingsToCarry, faq[], **author**, tags[], seoTitle, seoDescription, destinationType, status, publishedAt, isDeleted, deletedAt.

**Post** `post.model.ts`: **title**, slug (unique), **excerpt**, **content**, featuredImage, status, **author**, categories[], tags[], meta {views, likes, shares, readingTime}, seoTitle, seoDescription, publishedAt, isFeatured, isDeleted, deletedAt. Nothing increments views, likes or shares.

**Category** `category.model.ts`: **name** (unique), **title**, slug (unique), description, type, featuredImage, seoTitle, seoDescription. Deleted for real.

**Tag** `tag.model.ts`: **name** (unique), slug (unique), description, type, featuredImage, seoTitle, seoDescription, isDeleted, deletedAt.

**Lead** `lead.model.ts`: **fullname**, **email**, **phone** {isoCode, countryCode, internationalNumber, nationalNumber}, message, travellerCount {adults, children, infants}, package, packageQuery (free-form trip wishes), travelDate (not in the past), geoLocation, meta (browser and UTM), notes[] {content, author, createdAt}, assigned, priority (number), logs[] {action, details, author, previousStatus, leadStatus, timestamp}, source, status, isDeleted, deletedAt.

**NewsletterSubscriber** `subscribe.model.ts`: **email** (unique), name, isActive, preferences {blog, promotions, destinationSpecific}, unsubscribedAt.

## Enums that matter

| Enum | Values |
| --- | --- |
| Role | admin, manager, editor, worker, user |
| Content status | draft, published, archived |
| Package category | corporate, tradefair, leisure, educational |
| Package grouping | individual, group, fixed departure |
| Destination type | world, india |
| Lead status | new, open, contacted, qualified, proposal_sent, negotiation, follow_up, on_hold, converted, rejected, archived, pending, assigned, garbage, missed, lost, completed, cancelled |

No code moves a lead from one status to another. Which moves are allowed is undecided.

## Behaviour on save

- Slugs come from the title (Post, Package) or name (others). `publishedAt` is set on first publish. Both happen only on **create**, except Category and Tag names.
- Updates to Post, Package and Destination use `findByIdAndUpdate`, which skips these hooks. **Publishing a draft by update leaves `publishedAt` empty**, and retitling keeps the old slug (code).

## Traps

The first two, and the publishing problem above, are fixed in the code since 2026-12-23. Existing databases need the step in `docs/database/migration-history.md`.

- `Package.images` is declared with `types` instead of `type`, so submitted images are dropped (run).
- Package has a **unique** index on status + isDeleted + publishedAt. A second unpublished draft is refused (reported by the CRM planning test run). Whether the live database has this index is unchecked.
- Lead has no `softDelete`, although its interface declares one.
- Post declares a `comments` relation, but there is no Comment model.
