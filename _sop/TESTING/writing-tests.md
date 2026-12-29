# Writing tests

Which kind to write, and the rules that need one: [`../../docs/testing/testing-strategy.md`](../../docs/testing/testing-strategy.md).

API tests are in `apps/api/tests/api.test.js`. Run `pnpm test` in `apps/api`. The website has no tests. A pure function can be tested with Node's built-in runner and no new package.

1. Name the behaviour, not the function: "a second draft can be saved".
2. For a bug, write the test first and see it fail for the right reason.
3. Use the real local MongoDB and Redis, in a database whose name contains `test`. Never the live database or email account.
4. Use made-up people, such as `asha@example.com`. Never copy a lead or a log line.
5. Check the answer **and** what was stored.
6. Cover a normal case, bad input, no login, wrong role, and an unknown id.
7. For a version check, send two updates with the same version. One must get 409.
8. Run the new test alone, then the whole file.

Never skip or loosen a test to make it pass. If a test is wrong, say why in the change.
