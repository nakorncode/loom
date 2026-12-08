---
work_item: 20261208-2340-research-for-decision-facts
created: 2026-12-08T23:55:00+07:00
---

# Report: Run research for the facts that a decision rests on, as the interview does

## Result

The spec step now runs loom-research for a fact that a choice rests on, when the writer does not reliably know it,
and cites the research record as the source of the choice. The interview already did this. The autopilot needs no
text of its own, because it follows the steps of the spec skill.

Not done: nothing checks that the research was run. The rule depends on the writer judging which facts are not
reliably known.

## Try it

1. Open `skills/loom-spec/SKILL.md` at section 1. A paragraph should start with "When a choice rests on facts you do
   not reliably know".
2. Run `node --test tests/delegated.test.mjs`. The output should end with 14 tests, 14 pass and 0 fail.

## Checked

- The gather section of the spec step says that a choice resting on a fact the writer does not reliably know is checked with loom-research, and that its record is cited as the source; proof: the delegated test passes: ran, `node --test tests/delegated.test.mjs` gave 14 of 14 pass.
- The autopilot's text is unchanged; proof: the autopilot test passes: read, the diff touches no autopilot file.
- The two installed copies of the spec step equal its source after the sync; proof: the hashes of the three files: ran, the three files share one hash.
- The changelog names the change under Unreleased, in Changed; proof: the changelog test passes: read, the bullet sits in Changed.
- The full suite passes; proof: the tester's totals: ran, 155 of 155 pass in the tester's run.
- The review verdict is pass: read, no open finding.

## Unsure choices

None. Every decision of this item has the source `assistant`.

## Undo

Revert the commits newest first: the closing commit, then `7969b4e`, `e8ce24c`, `f1b4545` and `d15441e`.
Reverting the closing commit restores the task files. The review file was never committed, so it does not come
back.

## Needs you

- Push `main` when ready: `git push origin main`. It publishes the commits listed by `git log origin/main..main`,
  which now include the commits of this item.

## Lessons

The rule rests on the writer's judgement of what is not reliably known, and no check records that a research run
took place. A later item that needs proof of research would need a field in the decision table.
