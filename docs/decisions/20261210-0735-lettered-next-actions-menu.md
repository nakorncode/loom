---
id: 20261210-0735-lettered-next-actions-menu
status: in-force
superseded_by: none
created: 2026-12-10T07:35:00+07:00
work_item: 20261210-0735-guided-flow-and-setup-skills
---

# Every response ends with a lettered menu of next actions, and starting a roadmap item runs no interview

## Decision

In a repository set up with loom, a response ends with a next-actions menu of one to three items, lettered
A, B and C, with the recommended one first. The loom block says so, and every skill ends the same way. An
item that runs a skill holds its command in a code block under its label, written for the harness in use.
The user may paste the command or reply with the letter, and a letter reply is the user's order to run that
item of the latest menu. Nothing on the menu starts before the user picks it. A response that ends by
asking a round of questions carries no menu, because its letters would collide with the answer options.
Only one menu appears in a response, even when the user's own instructions ask for one too.

The only chaining without a pick is the combined skill and autopilot running their own steps. Starting a
roadmap item writes no work item and runs no interview: it recommends the command that fits the item first
and the other as an alternative.

No skill waits for a separate approval of a spec. A run stops only for an undecided question, a blocked
task or a claimed task that may be your own, a change outside a task's owned paths, uncommitted changes
it did not make on those paths, a merge that is not safe, a serious matter as
`20261208-2350-note-level-below-proposed` lists them, and before pushing or
opening a pull request, except the push of the `commit-branch-merge-push` finish value. Choices the
agent made itself are listed in the final report.

## Why

The owner wants every contributor to see what to do next in any session, to copy a command or to answer
with one letter. Keeping the full command beside the letter keeps the earlier reason, that an explicit
command is reliably turned into a skill call. The interview is optional, so running it by itself when an
item starts would choose the path for the owner. Rejected: letters without commands; commands without
letters, the earlier rule; a menu only after a skill, which leaves an ordinary session without direction;
approving the spec before work; keeping the interview as the automatic first step of a roadmap item.

## Consequences

A new skill ends the same way. A change to the menu rule changes the loom block, and so its version number.
The agent's own choices are checked by the person who merges, or after the merge where the repository
finishes by merging.
