---
id: DOC-CRM-ARCH
status: PROPOSED. The CRM is not built and not approved to start
load_when: [planning or building the CRM]
verified: 2026-12-23
---

# CRM + CMS Architecture

Facts and what the API lacks: [`../../context/CRM/crm-overview.md`](../../context/CRM/crm-overview.md).

## Confirmed by Mukesh

A new Next.js 16 app in `apps/crm`, for FCTRIPS employees. It creates and updates packages and manages leads. It uses the API and never the database.

## Parts

| Area | Screens | Needs from the API |
| --- | --- | --- |
| Access | Login, forgot and reset password, account confirmation | The website has no pages for the last two, so the links in those emails lead nowhere today |
| Leads | List with filters, detail, notes, status, assignment | All missing: [`../api/api-architecture.md`](../api/api-architecture.md) |
| Packages, trade fairs | List with drafts, form, preview, publish | Draft list and image upload missing |
| Blog, destinations, tags, categories | List and form | Draft list missing |
| Staff | Users, roles, block | Missing |
| History | Who changed what | Missing, ADR-0007 |

Suggested order: access, leads, packages, then the rest. Enquiries reach staff only by email today, so leads give the most value first.

## Structure

- Server components by default. Lists and forms that need state are client components.
- The browser talks to the CRM, and the CRM server calls the API and passes the login cookie on. One place, `lib/api/`, holds every call.
- **Test login first.** Cookies are `sameSite: strict` and tied to the API's host. The CRM address decides whether they work, and that address is undecided.
- The CRM hides what a person may not do, and still expects a 403 from the API.
- Realtime: Socket.IO tells the CRM that a lead arrived or changed, sending only its id. The CRM then reads it over REST, where permissions apply. The screen must also work with the socket down.
- Reuse Tailwind 4 and shadcn/ui as the website does. Copy the few shared components. Make a shared package only when the copies start to hurt.

## Not in scope until Mukesh asks

Quotations, bookings, payments, invoices, reports, WhatsApp or call integration.
