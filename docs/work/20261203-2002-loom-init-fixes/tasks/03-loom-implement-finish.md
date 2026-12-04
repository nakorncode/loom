---
id: 03
status: done
blocked_by: [02]
owns: [skills/loom-implement/SKILL.md]
verify: node -e "const s=require('fs').readFileSync('skills/loom-implement/SKILL.md','utf8');for(const w of ['do-nothing','commit-branch-merge-push','commit-branch-merge','loom-review','loom-init','Being asked to work it is the approval','ask whether to resume it','on every exit after step a','before the failure is reported','git merge --ff-only'])if(!s.includes(w))process.exit(1)"
---

# Give loom-implement four finish modes and a review step that calls loom-review

## Goal

After a passing review, loom-implement ends the work item in one of the four modes the repository saved,
and its review step runs loom-review. Each mode's behaviour is stated where the owner reads it.

## Acceptance

- [x] The finish step names the four values and what each does, in the order do-nothing, commit-branch,
      commit-branch-merge and commit-branch-merge-push.
- [x] A missing file or key means commit-branch. A value that is none of the four, including the retired
      `branch` and `merge`, stops the run and asks. The message names loom-init as the way to convert the value.
- [x] commit-branch keeps its present behaviour: without a remote it stops at the commit; with a remote it asks
      before pushing or opening a pull request. It removes the worktree with a plain removal and keeps the branch.
- [x] do-nothing leaves the finished code, the review file and the review fixes uncommitted in the worktree.
      It merges, deletes and pushes nothing. Its report names the worktree folder and the uncommitted paths,
      and it states that this is the exception to one commit per task.
- [x] commit-branch-merge runs the merge steps of the present merge mode, with the lock. When the default branch
      has moved, the work branch is rebased onto it inside its worktree; only non-overlapping text conflicts are
      resolved; the validator and each task's verify command run again. Any other conflict, or a failed check,
      stops the run and asks. A merge commit is never made, and the review is not run again.
- [x] The stops of the merge rules stay, except the moved-base stop, which the rebase rule replaces for this mode
      only: a failed fetch, a default branch behind its remote, a commit after the passing verdict, a commit the
      work item did not make, and a stale lock.
- [x] commit-branch-merge-push is the same as commit-branch-merge, then pushes the default branch without asking.
      It stops with the reason when there is no remote, a check fails or a conflict remains.
- [x] Step 4 runs loom-review in a sub-agent: the loom-reviewer profile when present, as the Agents section says.
      loom-review writes the review file. A passing verdict continues to step 5. A blocking finding that remains
      after loom-review's fix rounds becomes a task file, and the run returns to step 2 as before.
- [x] The Agents section and its optional profile wording stay.
- [x] Every phrase the verify command checks remains in the skill, and the new phrases are present.
- [x] The installed copies are not refreshed in this task. Task 07 does that.

## Notes

Decisions D2, D11, D12, D13, D14, D15 and D19, and P1 to P4 of the spec. The spec's decision table holds the
wording each mode must keep.

- Keep the existing steps 1 to 3 and the existing merge steps a to e. Change only the finish section, the review
  step and the stop list of section 1. Add to the stop list: a finish value that is not one of the four, and a
  conflict beyond the rule.
- The interface to loom-review is the work item id. loom-review writes the review file in the fields that step 4
  already uses (work_item, created, base, verdict) and reports the verdict. Do not describe its internals here.
- The verify command requires the phrase "Being asked to work it is the approval" and the phrase "ask whether to
  resume it". Keep both unchanged.
- Write each mode as a short paragraph of its own, so the owner can find the one they chose.
- The rebase rule for commit-branch-merge changes commit hashes of the work branch. The one-commit-per-task evidence
  still holds, because the task files keep their evidence text.

## Evidence

```
$ node -e "const s=require('fs').readFileSync('skills/loom-implement/SKILL.md','utf8');for(const w of ['do-nothing','commit-branch-merge-push','commit-branch-merge','loom-review','loom-init','Being asked to work it is the approval','ask whether to resume it','on every exit after step a','before the failure is reported','git merge --ff-only'])if(!s.includes(w))process.exit(1)"
exit 0
```

