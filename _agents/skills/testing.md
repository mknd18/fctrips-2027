# Skill: testing

**Purpose.** Spend tests where a fault would cost an enquiry, leak data or publish something wrong.

**Inputs.** The rules the change must keep, and how to run it.

**Context.** [`testing-strategy.md`](../../docs/testing/testing-strategy.md).

**Procedure.** [`writing-tests.md`](../../_sop/TESTING/writing-tests.md). Decide:

- **What is the worst thing this change could do?** Test that first.
- **Which layer shows it most cheaply?** Usually one API call against a real local database. Hooks and indexes do not show up with a mocked one.
- **Was the test seen to fail?**

**Rules.** Check stored data as well as the answer. Made-up people only. One behaviour per test.

**Validation.** It fails without the change, passes with it, and passes when run alone.

**Output.** Tests, or a clear list of what was checked by hand and what was not.

**Stop when.** The expected behaviour is not defined.
