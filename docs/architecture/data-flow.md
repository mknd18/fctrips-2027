---
id: DOC-ARCH-DATA-FLOW
status: Today verified from code; Target proposed
load_when: [tracing a page, form or email; changing how the website gets data]
verified: 2026-12-22
---

# Data Flow

## Today: reading

| Page | Data | Code (`apps/website/`) |
| --- | --- | --- |
| `/blog` | `GET /blog`, then more by cursor on scroll | `lib/postsData.ts`, `components/blog/InfiniteBlogList.tsx` |
| `/blog/[slug]` | `GET /blog/slug/:slug`, `/blog/recent`, `/category?type=post` | `app/(root)/blog/[slug]/page.tsx`, `components/blog/` |
| `/package/[slug]` | `GET /package/slug/:slug`, rendered on every request | `lib/packageData.ts` |
| `/` blog strip | `GET /blog/recent` | `components/home/BlogServerComponent.tsx` |
| Rest of `/`, `/tradefair`, `/gallery`, `/about`, policies | hardcoded | `components/home/`, `constants/` |
| `/india`, `/world` and their slugs, `/package` | placeholders, no data | `app/(root)/` |

The website never calls the destination or tag endpoints.

`sitemap.ts` is a fixed list, so new posts and packages are not added.

## Today: package enquiry

```text
QuickEnquiryForm → submitEnquiry (server action, Zod) → POST /enquiry (Joi)
  → Lead saved in MongoDB → job "enquiry" in emailQueue → worker → Gmail
  → connect@fctrips.com
```

Files: `components/package/QuickEnquiryForm.tsx`, `app/actions/enquiryAction.ts`, `apps/api/src/controllers/lead.controller.ts`.

- Every lead is stored as source `website_contact_form`, whatever was sent (code).
- The lead is saved first. The reply does not wait for the email queue.
- Not live yet: `docs/pending-changes.md`.

## Today: other flows

- **Contact form:** `components/contact/ContactForm.tsx` uses the same server action, with a message and no package.
- **Newsletter:** `NewsletterFormHeader` → `app/actions/newsletterAction.ts` → `POST /newsletter` → `NewsletterSubscriber`. No email is sent.
- **Account emails:** register, verify, forgot, reset and change password each add a job to the same queue.

## Email queue

One queue, `emailQueue`. Job types: `welcome`, `verification`, `resetPassword`, `contact`, `enquiry`, `default` (`apps/api/src/utils/emailTemplates.ts`). `contact` is never queued.

## Known gaps in the read path

- `fetchPackageList` requests `/package/list}` with a stray brace, gets 401 and returns an empty list (code, log).
- `lib/packageData.ts` has no fallback for `API_HOST`; `lib/postsData.ts` does.
- `/blog` has no revalidate setting, so it is probably fixed at build time (guess).

## Target (proposed)

1. Contact and trade fair forms post to `/enquiry`, with `package` optional and the real source kept.
2. Trade fairs become packages with category `tradefair`, so `/package/[slug]` serves them and the hardcoded lists go.
3. CRM edits go through the API, which then tells the website to revalidate that page.
4. The API emits a Socket.IO event to the CRM after a lead is saved. The saved lead stays the record; the event is only a hint to refresh.

The website side of points 1 to 3: [`../website/website-architecture.md`](../website/website-architecture.md).
