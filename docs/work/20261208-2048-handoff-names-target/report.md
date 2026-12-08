---
work_item: 20261208-2048-handoff-names-target
created: 2026-12-08T20:55:00+07:00
---

# Report: A handoff names its target repository, and its receiver checks the claims it makes about loom skills

## Result

A handoff record now says which repository it was written for, in a `target_repository` line of its frontmatter.
Before it runs any check, the next session compares that name with the folder of its own checkout. When they differ,
it stops and names the repository the record is for. A claim that a record makes about a loom skill now names that
skill's file, and the next session reads the file as it is now before it trusts the claim.

Not done yet:

- The check compares folder names. A copy of the repository in a folder with another name is refused until the owner
  renames the field in that record.

## Try it

1. Open `skills/loom-handoff/templates/handoff.md` and check that its frontmatter has a `target_repository` line
   between `work_item` and `status`.
2. Run `node --test tests/handoff.test.mjs`. You should see 6 pass and 0 fail.
3. Run `node --test tests/*.test.mjs`. You should see 163 pass and 0 fail.

## Checked

- A handoff's `target_repository` line is a name, never a path: ran, `node --test tests/handoff.test.mjs`: 6 pass, 0 fail.
- The writing step of loom-handoff sets the field to the folder name of the checkout and never to a path: ran, the same run.
- The picking-up step compares the field with the folder name of this checkout and, when they differ, stops before any Recheck line and names the repository the record is for: ran, the same run.
- A claim about a loom skill names its `SKILL.md` path in Recheck, and the reader reads that file as it is now before trusting the claim: ran, the same run.
- The Recheck sentence pinned by the lean-skills test keeps its words: ran, `node --test tests/lean-skills.test.mjs`: 8 pass, 0 fail.
- The Unreleased section of the changelog holds an entry for this change: ran, `node --test tests/changelog.test.mjs`: pass.
- The installed copies and the lock file match the sources after the sync: ran, `node --test tests/sync.test.mjs`: pass; the copies match `skills/loom-handoff`.
- The full suite passes: ran, `node --test tests/*.test.mjs` by the tester, after the review: 163 pass, 0 fail.

## Unsure choices

- D4, proposed: the name is the folder name of the checkout, such as `loom`, and not the name of a remote. The folder
  name is not a fixed name of the repository. If it is wrong, a correctly cloned copy in a folder with another name is
  refused until its record's field is renamed. The decision is in `questions.md`.

## Undo

Revert the commits of this item, newest first: the closing commit `docs: close 20261208-2048-handoff-names-target`,
then `a54ab25`, `e5435f6` and `4e72168`. Or run `loom-review-proposed` for the one proposed decision, which can revert
the item after your yes.

## Needs you

None of the checks needs a person. To publish, run `git push origin main`; this run never pushed. The push sends every
commit that main has ahead of origin, not only the commits of this item.

## Lessons

- The work branch was named with the time 23:60, which does not exist. It was renamed to 20:48 before its first commit,
  so check the minutes of an id are below 60.
- `loom-implement` writes one line per proposed row in `questions.md`, while `loom-review-proposed` reads a table with
  the columns `Decision | Work | Status`. This item writes a table, which is what the review skill reads.
