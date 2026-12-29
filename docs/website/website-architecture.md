---
id: DOC-WEB-ARCH
status: Today verified from code; Target proposed
load_when: [changing how pages load data, cache or appear in search; adding a page type]
verified: 2026-12-23
---

# Website Architecture

Conventions for writing pages: [`../../context/WEBSITE/website-overview.md`](../../context/WEBSITE/website-overview.md). Which page reads what: [`../architecture/data-flow.md`](../architecture/data-flow.md).

## Today

| Concern | How |
| --- | --- |
| Rendering | Server components. `/package/[slug]` renders on every request (`force-dynamic`). Nothing else sets a cache rule |
| Reads | `lib/packageData.ts`, `lib/postsData.ts`, on the server, with axios |
| Writes | Server actions in `app/actions/`, then the API |
| Visitor location | The browser calls ipapi.co and OpenStreetMap directly from the enquiry forms |
| SEO | `metadata` or `generateMetadata`, JSON-LD on the home, blog post and package pages, a `sitemap.ts` that adds published packages |
| Analytics | Google Tag Manager |
| Content source | API for blog and package pages. Typed into components for the rest |

## Workflows

| Workflow | State |
| --- | --- |
| Find a package and enquire | Works from a package page |
| Find a trade fair and enquire | Card → `/package/<slug>` → enquiry form. Shows published fairs only |
| Contact FCTRIPS | Saved and emailed to the team |
| Subscribe to the newsletter | Saved. Nothing is ever sent, and `/unsubscribe` links have no page |
| Browse by India or world | Placeholder pages |

## Target (proposed)

1. Home packages, trade fairs, `/india`, `/world` and `/package` read published packages from the API, so staff change them in the CMS and not in code.
2. Package pages are cached, and the API asks the website to refresh one page after a publish. The refresh route needs a shared secret.
3. The sitemap lists every published package and post.
4. One enquiry form component and one server action for every page, sending the real source.
5. A missing package and a failed API call show different pages.

## Limits

The website never decides a price, a permission or a status. It shows what the API returns.
