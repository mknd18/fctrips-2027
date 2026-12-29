# Website: `apps/website`

Fixes that are here but not live: [`../../docs/pending-changes.md`](../../docs/pending-changes.md).

How pages get data, caching and SEO: [`../../docs/website/website-architecture.md`](../../docs/website/website-architecture.md).

Next.js 16.5 App Router (Turbopack for both dev and build), React 19, Tailwind 4, shadcn/ui (new-york style), react-hook-form with zod, axios. Use pnpm, never npm: run commands in this folder, or `pnpm dev:website` in the main folder. Import with `@/`.

| Command | Use |
| --- | --- |
| `pnpm dev` | Port 4100 |
| `pnpm typecheck` | Type check |
| `pnpm lint` | ESLint, run directly. `next lint` no longer exists, and the build does not lint |
| `pnpm build` | **Needs the API running**, or it stops at `/blog` |

## Where things are

| Path | Holds |
| --- | --- |
| `app.config.ts` | Hosts, contact details, social links |
| `app/(root)/` | Every public page, with the navbar and footer from its `layout.tsx` |
| `app/(root)/package/[slug]/page.tsx` | Package page: API data, SEO tags and JSON-LD |
| `app/actions/` | Server actions that post enquiries and newsletter sign-ups to the API |
| `lib/packageData.ts`, `lib/postsData.ts` | Reads from the API |
| `schemas/` | zod form schemas |
| `components/ui/` | shadcn components. Reuse before writing a new one |
| `components/<area>/` | Components for one page or area |
| `constants/` | Gallery and other fixed lists |
| `app/globals.css` | Theme colours and heading styles |

## Patterns

- Pages are server components. Add `"use client"` only to the part that needs state or browser features.
- Call the API from the server only, through `lib/` or `app/actions/`, using `config.API_HOST`.
- `params`, `searchParams`, `cookies()` and `headers()` must be awaited: `const { slug } = await params`. Reading them directly fails.
- For Next.js questions, read the guide for the installed version in `node_modules/next/dist/docs/` instead of relying on memory. Version 16 differs from older ones: `middleware.ts` is now `proxy.ts`, and `revalidateTag` takes a second argument.
- Working form to copy: `components/package/QuickEnquiryForm.tsx` with `app/actions/enquiryAction.ts`. Do not copy `components/contact/ContactForm.tsx`.
- Phone fields accept 10-digit Indian mobile numbers only.
- Colours: `primary` navy, `secondary` teal, `gold`. Use the class names, not hex values. Buttons and cards use `rounded-4xl`.
- `h1` to `h3` already have size and margin from `globals.css`. Override with a class such as `mt-0` when needed.
- Images go in `public/images/<area>/` and use `next/image` with `alt` and `sizes`. A `quality` value must be listed in `images.qualities` in `next.config.ts` (now 75, 80 and 100), or Next.js uses the nearest one.
- `types/enums.d.ts` works for types only. Its enum values do not exist when the site runs.

## Easy to miss

- `next.config.ts` turns off `agentRules` and `experimental.agentUpgrade`. Without that, `pnpm dev` writes its own `AGENTS.md` into `apps/website`, beside our rules.
- **Trade fairs come from the API**, and from `constants/tradeFairs.ts` until they are published. The home page and `/tradefair` hide a fair that has ended: [`../PACKAGES/trade-fairs.md`](../PACKAGES/trade-fairs.md).
- `app/sitemap.ts` lists packages by itself. Other pages there, and the links in `components/navbar/`, are written by hand.
- `/india`, `/world` and `/package` are placeholders. `app/(root)/playground/` and `app/(root)/theme/` are for trying out designs.

## Environment variables

`ENV`, `HOST` (for example `https://fctrips.com`), `API_HOST`, `PORT`, `NEXT_PUBLIC_GTM_ID`. Set `HOST` and `API_HOST` even in development, because some files read them without a fallback.
