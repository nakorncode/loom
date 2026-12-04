---
id: 12
status: done
blocked_by: [11]
owns: [skills/loom-implement, skills/loom-review, skills/loom-autopilot, skills/loom-spec-and-implement, README.md, .agents/skills, .claude/skills, skills-lock.json]
verify: node scripts/sync-skills.mjs && node .loom/validate.mjs check && node --test tests/skills.test.mjs tests/sync.test.mjs
---

# Make the finish modes and the review step consistent

## Goal

Every finish mode can be followed as written, one party commits the review record, and the documents that describe
finishing agree with each other.

## Acceptance

- [x] In a do-nothing run, loom-implement makes no task commit, and loom-review reads the uncommitted work of the
      worktree, untracked files included.
- [x] When loom-implement calls loom-review, loom-review commits only its fixes, and loom-implement commits the review
      file, the spec ticks and the status change together. A direct run commits its own record, spec ticks included.
- [x] A commit after the passing verdict stops a merge only when it changes something outside the work item's folder and
      the roadmap.
- [x] The merge section reads in order: the stops, what may follow a stop, steps a to e, then the rebase rule, which
      names the lock file of the main checkout.
- [x] The text about the review sub-agent forbids a nested one, says that fix commits are loom-review's, and says what to
      do with a reviewer profile that may not change files.
- [x] A direct loom-review run of a work item works in that item's worktree, adds it when it is missing, and never commits
      on another branch.
- [x] commit-branch-merge-push stops before merging when the local default branch holds commits the remote lacks.
- [x] The README, loom-spec-and-implement and loom-autopilot agree with these rules, and the review template names the
      same resolutions as loom-review.
- [x] The installed copies match their sources, and the validator and the skill and sync tests pass.

## Notes

Findings F1, F2, F4, F5, F6, F7, F10, F11, F12 and F14 of the review. Decisions P12, P13 and P15 of the spec.

## Evidence

```
$ node scripts/sync-skills.mjs && node .loom/validate.mjs check && node --test tests/skills.test.mjs tests/sync.test.mjs
synced 11 skills and the validator
loom: documents ok
ℹ tests 37
ℹ pass 37
ℹ fail 0
ℹ duration_ms 5653.2982
exit 0
```
