---
id: DOC-PENDING
status: In this folder since 2026-12-23. Not on the live server
load_when: [releasing; a document and the code disagree on enquiries, packages, trade fairs or login]
verified: 2026-12-23
---

# Fixed in this folder, not live yet

Mukesh asked for these fixes on 23 December 2026. Set B came from `fctrips-stages-1-2.zip`. Set A was written again, because `fctrips-fixes.zip` was not available. **If that zip turns up, do not unpack it over this folder:** it would undo newer code. Compare it instead.

Some documents were written before the fixes. Where they still call one of these broken or pending, the tables below are right. Correct the document when you meet it.

The original files are in `private-files/backup-2026-12-23/`, which git ignores. They hold the old passwords, so delete that folder once the passwords are changed.

## Before the live server gets this

1. **Change every password that was in the files:** the MongoDB users, Redis, the Gmail app password, both token secrets, and the admin login. Changing the token secrets signs everyone out.
2. Put each app's settings in its `.env` on the server. `ecosystem.fctrips.config.js` in the main folder starts both apps and sets `ENV=production`.
3. Check that the admin account is confirmed. The API now refuses an unconfirmed one, and the confirmation email links to a page that does not exist.
4. Three trade fairs are ready to publish and four are drafts: [`../context/PACKAGES/trade-fairs.md`](../context/PACKAGES/trade-fairs.md). Until it is published, a fair shows without a page of its own.
5. On the server, check for Node 24 or newer, pnpm 11.5, and Redis 5 or newer (6.2 or newer is better). Install with pnpm as the release steps say, then send one test enquiry and see that the email arrives: Gmail was not tested with Nodemailer 11.
6. Deploy the API, then run the database step in [`database/migration-history.md`](database/migration-history.md). Until it runs, a second draft package is still refused. The same step is needed once on each developer's own database.
7. Deploy the website.

Release steps: [`../_sop/RELEASE/releasing.md`](../_sop/RELEASE/releasing.md). Delete this file when all of this is live.

## A. Enquiry and password fixes

| Area | After |
| --- | --- |
| Contact form | Posts to `POST /enquiry` through `app/actions/enquiryAction.ts` and shows success or failure |
| Enquiry without a package | Returns 201 and sends the email |
| Enquiry email | Shows destination, nights and the visitor's message, with the date in Indian time. What a visitor types cannot act as HTML |
| Enquiry reply | Does not wait for the email queue |
| Gmail failure | Reaches BullMQ, which tries up to 3 times |
| Location data | IPv6, whole-number locations and missing browser coordinates are accepted |
| Passwords | Gone from `ecosystem.config.js`, `nginx/mongodb/` and `data/auth.http`. PM2 reads an untracked `.env.ecosystem`, listed in `apps/website/.env.ecosystem.example`. Without it, PM2 starts the other sites and leaves the API out |

## B. API fixes and trade fair pages

| Area | After |
| --- | --- |
| Drafts | Many can exist, and they can be incomplete. Publishing checks excerpt, content, nights and itinerary |
| `PUT /package/:id` | Uses `save()`, so hooks run and `publishedAt` is set. A missing `status` no longer unpublishes |
| Slug | Can be sent for a package. A title change no longer alters it. Unique among items not deleted |
| Package `images`, filters, search, `/package/similar` | Work |
| Package `tradeFair` | fairName, startsOn, endsOn, city, country, venue, region, exhibitorsNote |
| `/change-password`, `/self-identification` | Need a login, and work |
| `/register` | Returns id, fullname and email only |
| `/login` | Refuses blocked and unverified accounts. **Check the admin account is verified first** |
| `POST /enquiry` | Drops staff fields sent by a visitor |
| Trade fairs on the website | Published `tradefair` packages, plus the fairs in `constants/tradeFairs.ts` that are not published yet. A fair is hidden after it ends |
| Trade fair data | `apps/api/data/tradefairs/packages.json`, sent with `save-packages.mjs`, until the CRM exists |
| Sitemap | Lists every published package |
| Tests | `pnpm test` in `apps/api`. See `docs/testing/testing-strategy.md` |

## C. API package updates

Mukesh approved these on 23 December 2026. `npm audit` finds nothing in `apps/api` after them.

| Area | After |
| --- | --- |
| Packages | mongoose 9, nodemailer 11, bullmq 6, bcrypt 6. Old password hashes still work |
| Removed | `geoip-lite` (unused) and `winston-mongodb` (no safe version) |
| Logs | Files only. Nothing is written to `application_logs` |
| Hooks | No `next()` in Mongoose hooks: return, or throw |

## D. Website package updates

Same request, 23 December 2026. `npm audit` finds nothing in `apps/website` after them.

| Area | After |
| --- | --- |
| Packages | swiper 14, zod 4, `@hookform/resolvers` 5.9 (zod 4 needs it) |
| Zod errors | Read `error.issues`. `error.errors` is gone in zod 4 |
| Home page blog carousel, small screens | Now moves with three posts. Swiper 11 left it still |

## E. One pnpm setup for all apps

Set up on 23 December 2026, after Mukesh ran the pnpm commands in the main `package.json`.

| Area | After |
| --- | --- |
| Install | `pnpm install` in the main folder, for every app. One `pnpm-lock.yaml`, with the package versions already tested |
| Commands | `pnpm dev:api`, `dev:website`, `build`, `lint`, `typecheck`, `test`. `dev:crm` only says that the CRM is not built |
| App names | `@fctrips/api` and `@fctrips/website` |
| `@fctrips/contracts` | Taken out of the commands. That package does not exist. Add it back if shared types are ever built |
| Packages added to the lists | `@types/ms`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@radix-ui/react-visually-hidden`. The code used them without listing them |
| Startup errors of the API | Show in the terminal during development |
| Server | Needs one folder with the whole project, and a new `cwd` in PM2 |

## F. API docs page

Mukesh asked for Swagger UI documentation on 24 December 2026. ADR-0009.

| Area | After |
| --- | --- |
| `/api/docs` | Swagger UI for every route. On when `ENV=development`, otherwise only with `API_DOCS=true` |
| Packages | `swagger-ui-express` and its types. Run `pnpm install` once |
| Server | Stays off with no action. Do not set `API_DOCS` there unless the staff routes may be seen by everyone |
