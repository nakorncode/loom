---
id: 20261203-1431-end-with-commands-and-finish-stops
status: in-force
superseded_by: none
created: 2026-12-03T14:31:00+07:00
work_item: 20261203-1423-merge-after-implement
---

# A skill ends by recommending explicit commands, and invoking one is the approval

## Decision

Every skill ends with one recommended command and at most two alternatives, written for the harness in use. No skill offers a lettered choice or starts the next skill from a bare reply; the only chaining is the combined skill running its own two steps and the roadmap skill running the interview of the item it was asked to start. No skill waits for a separate approval of a spec. A run stops only for an undecided question, a blocked task or a claimed task that may be your own, a change outside a task's owned paths, uncommitted changes it did not make on those paths, a merge that is not safe, and before pushing or opening a pull request. Choices the agent made itself are listed in the final report.

## Why

An explicit command is reliably turned into a skill call, while a bare word may not be. Rejected: a lettered choice with a bare reply as default, and approving the spec before work.

## Consequences

A new skill ends the same way. The agent's own choices are checked by the person who merges, or after the merge where the repository finishes by merging.
