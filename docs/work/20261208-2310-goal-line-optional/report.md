---
work_item: 20261208-2310-goal-line-optional
created: 2026-12-08T23:40:00+07:00
---

# Report: Make the goal line of the autopilot optional

## Result

The autopilot no longer asks the owner to type the goal line as a requirement. Its start section says the goal
line is optional, and that a run which stops early resumes when the same command runs again, from its files.
The goal line text and the bound of 40 turns for each row are unchanged. The reference for other harnesses says
the same in its Claude Code keep-going line.

Not done yet: the keep-going line of the reference is longer than the usual wrap; the review accepted that as debt.

## Try it

1. Open `skills/loom-autopilot/SKILL.md` at section 0. It should say that the goal line is optional and that a
   run resumes when the same command runs again.
2. Run `node --test tests/autopilot.test.mjs`. The output should end with 40 tests, 40 pass and 0 fail.

## Checked

- The autopilot's start section says the goal line is optional, and that a run resumes when the same command runs again; proof: the autopilot test passes: ran, 40 of 40 pass.
- The goal line text and the N rule are unchanged; proof: the autopilot test passes: ran, the same test file pins both.
- The keep-going line of the Claude Code harness in the reference says the goal line is optional; proof: the autopilot test passes: ran, the same test file.
- The two installed copies of the autopilot skill equal its source after the sync; proof: the hashes: ran, the source and both copies share one hash, and the reference file too.
- The changelog names the change under Unreleased, in Changed; proof: the changelog test passes: read, the bullet sits in Changed.
- The full suite passes; proof: the tester's totals: ran, the caller reported 154 of 154 pass; the review did not rerun it.
- The review verdict is pass: read, verdict pass with one accepted debt item.

## Unsure choices

None. Every decision of this item has the source `assistant`.

## Undo

Revert the commits newest first: the closing commit, then `9497c89`, `c8da300`, `1b5c22e` and `6f09ee3`.
Reverting the closing commit restores the task files. The review file was never committed, so it does not come
back.

## Needs you

- Push `main` when ready: `git push origin main`. It publishes the commits listed by `git log origin/main..main`,
  which now include the commits of this item.

## Lessons

Long lines passed review as accepted debt in three items in a row. No check measures the wrap width, so it drifts
until a reader notices it.
