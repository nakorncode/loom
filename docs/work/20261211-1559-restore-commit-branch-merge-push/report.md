---
work_item: 20261211-1559-restore-commit-branch-merge-push
created: 2026-12-11T17:05:00+07:00
---

# Report: Restore the finish mode commit-branch-merge-push, which pushes only after the owner says yes

## Result

The fourth finish mode `commit-branch-merge-push` is back. loom-init offers it as option D, and every skill
that reads the `Finish mode:` line accepts it. Under this mode a run merges the finished work into the default
branch the same way `commit-branch-merge` does, then asks in chat before pushing, and pushes only on a yes.
The unattended `loom-autopilot` merges it and prints the push command, and never pushes. The recommended
option stays `commit-branch`. Nothing has been pushed.

## Try it

1. Open `skills/loom-init/SKILL.md` and find Q1: option D is `commit-branch-merge-push`.
2. Run `node --test tests/*.test.mjs`; the last lines should show `pass 86` and `fail 0`.

## Checked

- loom-init Q1 lists option D and the instruction-file line names four values: ran, `grep` showed both places.
- loom-implement names four modes and no longer calls the value retired: ran, `grep` found no `retired`.
- The finish-mode lists in loom-review, loom-release, loom-guide and loom-autopilot name the fourth value: ran, `grep -c` gave at least 1 in each.
- loom-autopilot says the value never pushes unattended: ran, `grep` found the line.
- README describes the fourth value: ran, `grep` found it.
- Decision record exists, `in-force`, linked to this work item: read.
- Skill copies match their sources after the sync: ran, a second sync changed nothing.
- Full test suite passes: ran, 86 pass, 0 fail.

## Unsure choices

- The push rule. The owner asked for the value back and for push-only-on-owner-confirm was not stated in those words. I chose the reading that matches the existing rule that a push always waits for the owner. If the owner meant something else, the cost is one more edit to loom-implement section 5 and the decision record.
- Autopilot never pushes, even under this value. If the owner wants an unattended push, that is a separate decision, and it would break the owner-rule of `20261208-0926`.

## Undo

Revert the commits on `main` from `facd8a6` back to `e4c6a86`, or run `git revert` on the merge range. The
decision record `20261211-1559-restore-commit-branch-merge-push.md` must be removed with them.

## Needs you

- Push the default branch when you are ready: `git push origin main`. loom did not push.

## Lessons

- The retired-value sentence and the "three modes" wording were spread over six skills; a search for the old wording before the sync would have caught the stale ones earlier.
- The loom-autopilot "several ids" rule named one mode exactly; a grep for each mode name should be part of the registration check.
