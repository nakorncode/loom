---
id: 20261229-1602-commit-and-push-without-asking
status: in-force
superseded_by: none
created: 2026-12-29T16:02:26+07:00
work_item: 20261229-1554-worktree-for-parallel-work
---

# A loom project commits and pushes without asking, and has no finish mode

## Decision

A loom project commits after every meaningful step and pushes to its own remote without asking. Small work
happens on the default branch. Large work, and small work that needs a worktree, happens on `loom/<id>`,
which is merged back after a passing review and deleted. There are no pull requests unless the owner asks.

Still forbidden or asked first: force-pushing or rewriting pushed history; committing secrets or personal
data; creating a public repository or changing visibility without the owner's choice; a loss that a revert
cannot restore; spending money; sending anything outside the machine other than that push; changing files
outside the project.

GitHub is set up at init through `gh`, private by default, and is optional: without a remote the same rules
apply and nothing is pushed.

## Why

The owner's users let an agent work and follow it on GitHub; they rarely want to choose how work ends.
Rejected: the four finish modes; a mode that asks before each push.

## Consequences

A wrong change can reach the remote before the owner sees it, and is undone with a revert commit.
