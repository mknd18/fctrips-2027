# Making a change

1. **Say the goal in one line.** If two readings lead to different results, ask. Otherwise pick the likelier one and say which.
2. **Load the context** for the task from [`../../context/README.md`](../../context/README.md), and check [`../../docs/decisions/README.md`](../../docs/decisions/README.md) if the change touches the design.
3. **Find the code.** Search for the text, route or component name. For a bug, check [`../../context/known-issues.md`](../../context/known-issues.md). Then find the cause before editing.
4. **Check who else uses it.** The website calls the API from `apps/website/lib/` and `apps/website/app/actions/` only. Search there before changing a response.
5. **Make the smallest change** that fixes the cause, in the style of the file.
6. **Check it.** Run `pnpm typecheck` and `pnpm lint` in the app. Then run the changed path: a request for the API, or the page at phone and desktop width for the website.
7. **Update documents** that describe what you changed: [`../AGENT/updating-documents.md`](../AGENT/updating-documents.md).
8. **Report** what changed, what you checked, what you did not check, and anything the person must do, such as adding an environment variable.

Stop and ask if the change needs a new dependency, a change to existing live data, a decision that is only Proposed, or a deployment.
