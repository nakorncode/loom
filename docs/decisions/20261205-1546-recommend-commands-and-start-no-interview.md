---
id: 20261205-1546-recommend-commands-and-start-no-interview
status: in-force
superseded_by: none
created: 2026-12-05T15:46:00+07:00
work_item: none
---

# A skill ends by recommending explicit commands, and starting a roadmap item runs no interview

## Decision

Every skill ends with one recommended command and at most two alternatives, written for the harness in
use. No skill offers a lettered choice or starts the next skill from a bare reply; the only chaining is
the combined skill and autopilot running their own steps. Starting a roadmap item writes no work item
and runs no interview: it recommends the command that fits the item first and the other as an
alternative.

No skill waits for a separate approval of a spec. A run stops only for an undecided question, a blocked
task or a claimed task that may be your own, a change outside a task's owned paths, uncommitted changes
it did not make on those paths, a merge that is not safe, a serious matter as
`20261205-1545-delegate-open-choices-when-the-interview-is-skipped` lists them, and before pushing or
opening a pull request, except the push of the `commit-branch-merge-push` finish value. Choices the
agent made itself are listed in the final report.

## Why

An explicit command is reliably turned into a skill call, while a bare word may not be. The interview
is optional, so running it by itself when an item starts would choose the path for the owner. Rejected:
a lettered choice with a bare reply as default; approving the spec before work; keeping the interview
as the automatic first step of a roadmap item.

## Consequences

A new skill ends the same way. The agent's own choices are checked by the person who merges, or after
the merge where the repository finishes by merging.
