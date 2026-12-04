---
id: 01
status: done
blocked_by: []
owns: [.gitignore]
verify: git check-ignore -q .loom/worktrees/x && git check-ignore -q .loom/merge.lock
---

# Add the root ignore file for worktrees and the merge lock

## Goal

The repository root ignores the worktree folder and the merge lock, so neither shows in `git status`.

## Acceptance

- [x] The root ignore file exists and lists exactly the two lines below.
- [x] The verify command succeeds.

## Notes

Create one new file with these two lines and nothing else:

```
.loom/worktrees/
.loom/merge.lock
```

No other file changes in this task.

## Evidence

```
$ git check-ignore -q .loom/worktrees/x && git check-ignore -q .loom/merge.lock
exit 0
```
