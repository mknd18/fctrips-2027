# Project overview

**Goal:** one platform for First Choice Trips. Visitors find a package and enquire. Staff publish packages and work on the enquiries.

| Part | Users | Purpose |
| --- | --- | --- |
| Website | Travellers and businesses, mostly in India | Pages, packages, blog, enquiry and newsletter forms |
| CRM + CMS (planned) | FCTRIPS employees | Create and update packages and content, manage leads |
| API | The two apps above | Data, business rules, permissions, email |

**Business lines:** leisure, trade fairs, MICE. See [`../DOMAIN/company.md`](../DOMAIN/company.md).

## What an enquiry does today

Package page form → API saves a lead → an email goes to connect@fctrips.com → staff work from the inbox. There is no screen for leads. The Contact page form sends nothing yet: [`../known-issues.md`](../known-issues.md).

## Not part of this project, as far as any source shows

Online booking, payments, invoices, quotations, supplier or hotel stock, visa case handling, customer accounts, a mobile app. The Terms page says bookings are made "via our website", but the site has no booking feature. Do not build toward any of these without a request.

## State

What is built, pending or undecided: [`../../docs/traceability.md`](../../docs/traceability.md).
