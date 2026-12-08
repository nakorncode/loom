---
work_item: 20261208-0950-init-version-guard
created: 2026-12-08T09:56:00+07:00
---

# Report: an old loom-init no longer takes a newer repository backwards

## Result

When `loom-init` is older than the repository it runs in, it now changes nothing, says why and says how to
update it. The README says where the skills should live and when to update a repository. The script that
would report outdated repositories is only noted in the roadmap. A `loom-init` from before this change
still downgrades, so update yours once.

## Try it

1. In a throwaway git repository, write an `AGENTS.md` whose loom block opens with a number higher than
   yours, such as `v:99`.
2. Run `/loom-init` there. You should see both numbers and the way to update, and `git status` should show
   no change.

## Checked

- The skill compares the numbers before installing and ends the run when the repository's is higher: read.
- A model run on a repository with a higher number leaves it untouched and says why: ran, a Haiku agent on a `v:99` fixture.
- The README states where the skills live and when to update: read.
- The roadmap has a row for the report script with its trigger: read.
- The changelog has an entry and the tests pass: ran, 149 of 149.

## Unsure choices

None.

## Undo

Revert the commits of this work item, from `docs: add the loom-init version guard work item` to `docs: close
20261208-0950-init-version-guard`.

## Needs you

- Merge the branch `loom/20261208-0950-init-version-guard` when the run did not, then push so that other
  installs get the check.
- Decide whether `AGENTS.md` should require a higher block number for every change to the block template.
  The guard depends on it and nothing states it there.

## Lessons

An untracked handoff record makes the working tree unclean for the merge step.
`loom-handoff` and `loom-implement` do not say what happens to a record once its work is done.
