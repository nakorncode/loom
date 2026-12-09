---
work_item: 20261209-0820-questions-table-format
created: 2026-12-09T08:40:00+07:00
---

# Report: Write the questions file of a closed work item as the table that the review skill reads

## Result

When a work item closes with a proposed decision, its `questions.md` is now one table with the columns
`Decision | Work | Status`, the form that the review of proposed decisions reads and updates. Before this change the
close step wrote one line per decision, so the review skill could not find the decision in that file. The one closed
item that had such a file, 20261208-2028-owner-order-consent, is converted to the table, so its proposed decision can be
reviewed now.

Not done yet:

- Nothing else. The review skill itself was already right and is unchanged.

## Try it

1. Open `skills/loom-implement/SKILL.md`, section 4, step 2 of the pass case, and check that it names the table with the
   three columns.
2. Open `docs/work/20261208-2028-owner-order-consent/questions.md` and check that its D2 row has the status `open`.
3. Run `node --test tests/reporting.test.mjs`. You should see 24 pass and 0 fail.
4. Run `node --test tests/*.test.mjs`. You should see 169 pass and 0 fail.

## Checked

- The close step of loom-implement says that `questions.md` is one table with the columns `Decision | Work | Status`,
  and keeps the rule for when it is written and the `Commits:` line: ran, `node --test tests/reporting.test.mjs`: 24 pass, 0 fail, including the new table test.
- The questions file of 20261208-2028-owner-order-consent is the table, with its one decision row at status `open`: ran, read; the reporting test still passes.
- The Unreleased section of the changelog has an entry for the change: read; `node --test tests/changelog.test.mjs` passes.
- The installed copies and the lock file match the sources after the sync: read; `node --test tests/sync.test.mjs` passes.
- The full suite passes: ran, `node --test tests/*.test.mjs` by the tester after the review: 169 pass, 0 fail.

## Unsure choices

None. Both decisions were certain, and neither binds a choice that is still open.

## Undo

Revert the commits of this item, newest first: the closing commit `docs: close 20261209-0820-questions-table-format`, then
`c3fc0ea`, `e3ac669` and `bbb51bd`. Reverting `c3fc0ea` puts the R40 questions file back in the line form.

## Needs you

None of the checks needs a person. To publish, run `git push origin main`; this run never pushed.

## Lessons

- The line form in the close step and the table form in the review skill were both written separately, and nothing
  tested that they agree. A test that pins the table in the close step now covers it.
- The R40 item was closed with the line form, so its decision could not be reviewed until this change. Check the reader
  of a file when a skill writes it.
