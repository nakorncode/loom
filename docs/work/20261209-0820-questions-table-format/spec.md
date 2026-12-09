---
id: 20261209-0820-questions-table-format
status: done
created: 2026-12-09T08:20:00+07:00
kind: fix
---

# Write the questions file of a closed work item as the table that the review skill reads

## Problem

loom-implement writes `questions.md` at close as one line for each proposed decision. loom-review-proposed reads that
file as a table with the columns Decision, Work and Status, and changes the status column when the owner answers. The
two skills describe different forms, so the file the first one writes cannot be read by the second as written. The one
closed item with such a file, 20261208-2028-owner-order-consent, has the line form, and its proposed decision cannot be
reviewed by the skill.

## Decisions

| # | Decision | Why | Source |
|---|---|---|---|
| D1 | loom-implement writes `questions.md` at close as one table with the columns `Decision \| Work \| Status`, one row for each proposed decision with the status `open`, followed by the `Commits:` line. | The review skill reads exactly that table and changes its status column, so the close step must write the form the review reads. | assistant: the section Find the rows of loom-review-proposed reads the table. |
| D2 | The questions file of 20261208-2028-owner-order-consent is converted to the table, with its D2 row and the status `open`. Its commits and the wording of its decision stay. | The review skill finds no row in the line form. Only the form of the file changes, not the decision it records. | assistant: the same reason as D1, applied to the one closed item that has the file. |

Withdrawn: changing loom-review-proposed to read the line form; a second file for the status of each row.

## Acceptance

- [x] The close step of loom-implement says that `questions.md` is one table with the columns `Decision | Work | Status`,
  and keeps the rule for when it is written and the `Commits:` line; proof: `node --test tests/reporting.test.mjs` passes,
  including a new test for the table.
- [x] The questions file of 20261208-2028-owner-order-consent is the table, with its one decision row at status `open`;
  proof: read, and `node --test tests/reporting.test.mjs` still passes.
- [x] The Unreleased section of the changelog has an entry for the change; proof: `node --test tests/changelog.test.mjs`
  passes.
- [x] The installed copies and the lock file match the sources after the sync; proof: `node --test tests/sync.test.mjs`
  passes.
- [x] The full suite passes; proof: the tester runs `node --test tests/*.test.mjs` and reports no failure: 169 pass, 0 fail.

## Out of scope

- loom-review-proposed, whose reading of the table is already right.
- Any other closed work item: only 20261208-2028-owner-order-consent has a questions file in the line form.

## Technical shape

The change is wording in the close step of loom-implement, one new test in the reporting test file, the converted
questions file of the R40 item, the changelog entry, and the copies that the sync regenerates. No code changes.

## Registration points

- README skill table: not touched; no skill is added or renamed.
- Install lines of loom-init: not touched; no skill is added.
- Managed block of the instruction file and its template: not touched; the block names `questions.md` but not its form.
- Copies and lock file from the sync: task 02 owns `.agents/skills/loom-implement`, `.claude/skills/loom-implement` and
  `skills-lock.json`.
- CHANGELOG: task 02 owns it.
- GLOSSARY.md: not touched; no term is settled here.
- Tests that name skills: `tests/reporting.test.mjs` names the close step; task 01 owns it, and its existing pinned
  sentences keep their words.

## Risks and unverified facts

- The converted file changes the form of a closed item's record. Git history keeps the line form.

## Provenance

- none
