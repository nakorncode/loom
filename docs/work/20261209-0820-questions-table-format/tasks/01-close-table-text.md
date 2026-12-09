---
id: 01
status: done
blocked_by: []
owns: [skills/loom-implement/SKILL.md, tests/reporting.test.mjs]
---

# Name the table form of questions.md in the close step

## Goal

The close step of loom-implement says that `questions.md` is one table with the columns `Decision | Work | Status`, one row for each proposed decision at the status `open`, followed by the `Commits:` line.

## Acceptance

- [x] `tests/reporting.test.mjs` has a new test that pins the table: the close step says `as one table with the columns` followed by the three column names, and says that each row has the status `open`.
- [x] The close step of `skills/loom-implement/SKILL.md` carries that sentence in place of the wrapped words "one line for each such row with its decision, and the line". The two sentences that the existing tests pin keep their words.
- [x] `node --test tests/reporting.test.mjs` passes.

## Notes

Write the new test first, run the file once and see it fail, then edit the close step. The close step is wrapped at about 110 columns; the test collapses whitespace, so match the collapsed text, and re-read the exact lines before any Edit. Do not touch loom-review-proposed.

Checks: `node --test tests/reporting.test.mjs` while working. Record in these notes what each run showed.

Run before the edits: 23 pass, 1 fail (the new table test). Run after: 24 pass, 0 fail.
