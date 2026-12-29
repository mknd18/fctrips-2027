# Known issues

Found by reading the code on 22 and 23 December 2026, not by testing the live site. Delete an entry when it is fixed. Do not fix one as a side effect of other work; mention it instead. Fixes that are here but not live: [`../docs/pending-changes.md`](../docs/pending-changes.md).

## Security

- Passwords that were in the project files until 23 December 2026 must be changed on the server. See the steps in [`../docs/pending-changes.md`](../docs/pending-changes.md).
- `app.ts` allows every origin, and the input sanitiser is commented out.
- The email queue writes customer details and reset links into the logs.

More, with sources: [`../docs/architecture/security-architecture.md`](../docs/architecture/security-architecture.md).

## Packages

- A database made by the old API still refuses a second draft until the step in [`../docs/database/migration-history.md`](../docs/database/migration-history.md) is run on it.
- A trade fair has no page of its own until it is published: [`PACKAGES/trade-fairs.md`](PACKAGES/trade-fairs.md).

## API behaviour

- `config/redis.ts` ends the whole API process on any Redis error when `ENV=production`. A short Redis interruption takes the API down until PM2 restarts it.
- Account emails link to `FRONTEND_URL/verification/…` and `/reset-password/…`. The website has no such pages, so a user cannot confirm an account or reset a password from the email. Decide whether they belong in the CRM.
- Validation details never reach the client. `createHttpError` drops them, so callers see only a general message.
- `GET /:id` for categories and tags is never reached, because `GET /:slug` matches first.

## Website

- Five effects set state directly, which `pnpm lint` reports as warnings (`react-hooks/set-state-in-effect`, new with Next.js 16): `components/blog/TableOfContents.tsx`, `components/blog/NewsletterFormHeaderOld.tsx`, `components/ui/carousel.tsx`, `hooks/useMediaQuery.ts` and `app/(root)/playground/location/page.tsx`. When all are fixed, remove the override in `eslint.config.mjs`.
- The Nginx config in `apps/website/nginx/fctrips` tells browsers to keep every page for a year. If the live server uses it, returning visitors see old pages after an update.
- The old office address is still in `app/(root)/page.tsx`, `app/(root)/package/[slug]/page.tsx` and `apps/api/src/config/config.ts`. The API file also has a different phone number and placeholder social links.
- Some links in `components/footer/footerAccordion.tsx` and `components/navbar/DesktopMenu.tsx` point to pages with no route in this repository, such as `/corporate`.
