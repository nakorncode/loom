---
id: 02
status: done
blocked_by: [01]
owns: [skills/loom-implement/SKILL.md, .agents/skills/loom-implement, .claude/skills/loom-implement, skills-lock.json]
verify: node -e "const s=require('fs').readFileSync('skills/loom-implement/SKILL.md','utf8');for(const w of ['git worktree add','.loom/worktrees','.loom/merge.lock','git worktree remove','overlap','Being asked to work it is the approval','ask whether to resume it'])if(!s.includes(w))process.exit(1)" && node scripts/sync-skills.mjs && node .loom/validate.mjs check && node --test tests/skills.test.mjs
---

# Teach loom-implement to work in a worktree, check overlap and merge under a lock

## Goal

The loom-implement source describes the worktree lifecycle: creation before the first task, the overlap
stop, work inside the worktree, the merge under the lock from the main checkout, and removal rules.

## Acceptance

- [x] Step 1 commits the work item's documents on the work branch from the main checkout, returns the
      main checkout to the default branch, then adds the worktree at the worktree folder for that branch.
      An existing worktree at that path is resumed, not recreated.
- [x] Before step 1, the run reads the owned paths of active work items on the default branch and on
      each unmerged work branch; an overlap stops the run and names the blocking work item.
- [x] Step 3 runs every task command, the validator and the commits with the worktree as working directory.
- [x] The stop list adds: a stale lock, an overlap, and a worktree that is not clean at removal.
- [x] The merge mode runs, in order, from the main checkout: create the lock exclusively, switch to the
      default branch, fast-forward merge the work branch, run the validator, remove the worktree without
      force, delete the work branch, remove the lock. A lock that already exists stops the run and names it.
- [x] The existing phrases the skill tests check remain, so the wording "Being asked to work it is the
      approval" and "ask whether to resume it" stay unchanged.

- [x] After the sync command, the installed loom-implement copies and the lock file match the source,
      and the validator passes.

## Notes

Edit the source, never a copy. The installed copies are refreshed in this task by the sync command,
which the repository requires after any source change. This task owns those copies and the lock file
because the owner chose this in the work item's spec (decision D13); the former task 03 is dropped.

If `git status` shows a change outside the owned paths after the sync, stop and ask before committing.

Git facts from the spec's risks section: a branch held by a worktree cannot be deleted, and git refuses
to remove a dirty worktree without force. Write the merge order to respect both.

The merge step and the stop list must keep the existing rules: fast-forward only, no merge commit,
no push, and the stops for an unexpected commit or a moved base.

## Evidence

```
$ node -e "const s=require('fs').readFileSync('skills/loom-implement/SKILL.md','utf8');for(const w of ['git worktree add','.loom/worktrees','.loom/merge.lock','git worktree remove','overlap','Being asked to work it is the approval','ask whether to resume it'])if(!s.includes(w))process.exit(1)" && node scripts/sync-skills.mjs && node .loom/validate.mjs check && node --test tests/skills.test.mjs
synced 10 skills and the validator
loom: documents ok
ℹ tests 33
ℹ pass 33
ℹ fail 0
exit 0
```
