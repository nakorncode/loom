---
work_item: 20261210-0917-update-warns-committed-edits
created: 2026-12-10T09:22:00+07:00
---

# Report: loom-update warns about committed edits to repository skills

## Result

`loom-update` now notices an edit to a repository skill even after it was committed, names it and asks
whether to keep it, and a kept edit is still noticed at the next update. The roadmap note of R38 names
`loom-update`. The skill itself has not been run by an agent on a real repository.

## Try it

1. In a repository that has loom, change one line of a skill under `.claude/skills/` and commit it.
2. Run `/loom-update` there. It should name that folder and commit and ask before installing.

## Checked

- `loom-update` finds committed and uncommitted edits, names them and asks: read; the git method itself was
  run in a temporary repository with a simulated install.
- It keeps an edit under its own commit: read, with the same run.
- The R38 note names `loom-update`: read.
- `node --test tests/*.test.mjs` passes: ran, 87 passed and 0 failed.

## Unsure choices

None.

## Undo

Revert the commits of this work item, from `docs: spec 20261210-0917-update-warns-committed-edits` to
`docs: close 20261210-0917-update-warns-committed-edits`.

## Needs you

- Push when ready: `git push origin main`.
- One rare case is left: an edit made on a side branch before an update and merged after it, with the
  conflict resolved to the branch's side, may be missed.

## Lessons

A rule that reads git history has to say what happens when the commit it looks for is missing. The
untracked handoff folder makes every merge stop and ask.
