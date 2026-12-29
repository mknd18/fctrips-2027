---
id: DOC-API-ENDPOINTS
status: Today only, verified from code
load_when: [calling, testing or changing a specific route]
verified: 2026-12-24
---

# Endpoints Today

Paths follow `/api/v1`. Sources are in `apps/api/src/`: routes in `routes/v1/<name>.routes.ts`, handlers in `controllers/<name>.controller.ts`, bodies in `dto/<name>.dto.ts`. **P** is public, **A** needs an admin. "Web" means the website calls it.

The same routes with every field, reply and example, and a way to try them: http://localhost:4101/api/docs while the API runs. This table is the short version.

The live API does not have the fixes in `docs/pending-changes.md` yet.

## Auth: `v1.routes.ts`, `auth.controller.ts`, `services/validation.service.ts`

| Method and path | Access | Input | Notes |
| --- | --- | --- | --- |
| POST `/register` | P | fullname, email, phone (digits with country code), password 6-24, consent=true | Returns id, fullname and email. Fixed 2026-12-23, not live |
| PUT `/verification/:token?code=` | P | | Confirms the account |
| POST `/login` | P | email, password | Tokens arrive as cookies only |
| PUT `/forgot-password` | P | email | Link lasts 15 minutes |
| PUT `/reset-password/:token` | P | newPassword 8-24 | |
| PUT `/change-password` | Any login | oldPassword, newPassword, confirmNewPassword | Fixed 2026-12-23, not live |
| POST `/refresh-token` | P | refresh cookie | New access token goes to the cookie, not the body |
| GET `/self-identification` | Any login | | Fixed 2026-12-23, not live |
| PUT `/logout` | P | refresh cookie | |

## Blog: `/blog`, `post.*`

| Method and path | Access | Notes |
| --- | --- | --- |
| GET `/` | P, Web | Published, cursor list |
| GET `/slug/:slug` | P, Web | |
| GET `/recent` | P, Web | Latest 3 |
| GET `/related?postId=&limit=` | P | Both required. Same category or tag. The website has the code but does not use it |
| POST `/` | A | title, excerpt, content required |
| GET, PUT, DELETE `/:id` | A | DELETE is soft and archives |

## Package: `/package`, `package.*`

| Method and path | Access | Notes |
| --- | --- | --- |
| GET `/` | P | Cursor list. Filters below |
| GET `/slug/:slug` | P, Web | |
| GET `/list` | P, Web | All published slugs. The website calls it with a typo |
| GET `/similar?packageId=&limit=` | P | Fixed 2026-12-23, not live |
| POST `/` | A | title, packageCategory, destination required. Publishing also needs excerpt, content, durationNights, itinerary |
| GET, DELETE `/:id` | A | DELETE is soft and archives |
| PUT `/:id` | A | Send only what changes. `status` and `template` keep their value when left out (run) |

Filters on `GET /package`: `category`, `destination`, `minPrice`, `maxPrice`, `duration` and `search` all work (run). They are fixed since 2026-12-23, not live.

## Destination: `/destination`, `destination.*`

| Method and path | Access | Notes |
| --- | --- | --- |
| GET `/` | P | Published, cursor list. Tags arrive without name or slug |
| GET `/slug/:slug` | P | |
| POST `/` | A | name, title, excerpt, content, location, destinationType required |
| GET, PUT, DELETE `/:id` | A | PUT needs full URLs for images. DELETE is soft |

## Category and tag: `/category`, `/tag`

| Method and path | Access | Notes |
| --- | --- | --- |
| GET `/category`, `/tag` | P; Web uses category | Page list, optional `type` |
| GET `/category/:slug`, `/tag/:slug` | P | |
| GET `/category/:id`, `/tag/:id` | A | **Unreachable:** `/:slug` answers first with 404 (run) |
| GET `/tag/health` | P | **Unreachable**, same reason (run) |
| POST `/category`, `/tag` | A | Category: name, title. Tag: name |
| PUT `/category/:id`, `/tag/:id` | A | Category `title` is rejected on update (run) |
| DELETE `/category/:id` | A | Permanent, no check for use |
| DELETE `/tag/:id` | A | Soft. Refused if a post uses it; packages and destinations are not checked |

## Other

| Method and path | Access | Source | Notes |
| --- | --- | --- | --- |
| POST `/enquiry` | P, Web | `lead.*` | fullname, email, phone required. `package` is optional. Staff fields are dropped. Fixed 2026-12-23, not live |
| POST `/newsletter` | P, Web | `newsletter.routes.ts`, `newsletterSubscriber.*` | email required, name optional |
| GET `/config` | P | `website.controller.ts` | Company details; phone and address are out of date |
| GET `/` (server root, no `/api/v1`) | P | `index.routes.ts` | Welcome message |

There is no route to read, update or delete leads or subscribers, or to manage users.
