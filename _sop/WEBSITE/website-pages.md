# Website pages and forms

Facts and patterns: [`../../context/WEBSITE/website-overview.md`](../../context/WEBSITE/website-overview.md). For wording: [`../../context/DOMAIN/company.md`](../../context/DOMAIN/company.md).

## Add a page

1. Create `app/(root)/<path>/page.tsx` as a server component. Reuse a page header from `components/`.
2. Export `metadata` with a `title`, a `description` and `alternates.canonical`. The layout adds the brand to the title. For a page from API data, use `generateMetadata`, as the package page does.
3. Get data on the server through `lib/`. Call `notFound()` when the record is missing.
4. Add the page to `app/sitemap.ts`. Add it to the navbar and footer if visitors should find it there.

## Add a form

1. Put the zod schema in `schemas/` and match the API's Joi limits.
2. Post through a server action in `app/actions/`. Never call the API from the browser.
3. Show a sending state, a success message and an error message. **Report success only after the API answers 201.**

## Add a workflow (more than one page or step)

1. Write the steps with [`../../_templates/WORKFLOW.md`](../../_templates/WORKFLOW.md): what the visitor does, what is saved, who is told, and what happens when a step fails.
2. Build the API part first. The workflow is finished when the record is saved, not when a page says so.
3. Add its row to [`../../docs/website/website-architecture.md`](../../docs/website/website-architecture.md).

## Check

1. `pnpm typecheck` and `pnpm lint`.
2. Open the page at about 375 px and 1280 px wide. Look for sideways scrolling and missing images.
3. For a form, send one test enquiry to a **local** API and confirm it was saved. Never test against the live API.
