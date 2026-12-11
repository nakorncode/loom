---
id: 20261211-1559-restore-commit-branch-merge-push
status: in-force
superseded_by: none
created: 2026-12-11T15:59:00+07:00
work_item: 20261211-1559-restore-commit-branch-merge-push
---

# The finish mode commit-branch-merge-push returns and pushes only after the owner says yes

## Decision

A fourth finish value, `commit-branch-merge-push`, is offered by loom-init as option D and accepted by every
skill that reads the `Finish mode:` line. A run under it does what `commit-branch-merge` does, with the same
stops and checks, and then asks the owner in chat before pushing the default branch. It pushes only on a yes
given in that run. Under `loom-autopilot`, which has no owner to answer during the run, the value merges and
prints the push command, and never pushes. The recommended option in loom-init stays `commit-branch`.

This amends the finish-mode list of `20261208-0926-loom-installs-only-markdown`. That record's other parts,
including the rule that a push always waits for the owner, stay in force.

## Why

The owner asked for the value to return, so that a merge and its push can be one run that still stops for a
yes. The retired value pushed without asking, which `20261210-0735-lettered-next-actions-menu` records as its exception. Keeping the push behind a question in the same chat
keeps the owner on every push, as `20261208-0926` requires. An unattended run cannot ask, so it stops short
of the push. Rejected: a push with no question, which breaks the owner rule; making `commit-branch-merge-push`
the default, which changes what a new repository does without its owner choosing it; and a push by
`loom-autopilot` after the run, which has no one to give the yes.

## Consequences

Any later change to the finish modes must update loom-init Q1, the finish-mode lists of the skills named in
`docs/work/20261211-1559-restore-commit-branch-merge-push/spec.md`, and the README. A repository set to this
value merges without asking, as `commit-branch-merge` does, so its owner is asked only before the push.
