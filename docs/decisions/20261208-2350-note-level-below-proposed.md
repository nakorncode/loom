---
id: 20261208-2350-note-level-below-proposed
status: in-force
superseded_by: none
created: 2026-12-08T23:50:00+07:00
work_item: 20261208-2350-note-level-below-proposed
---

# A less sure choice that binds nothing else is noted, and any other less sure choice is proposed

## Decision

A choice the assistant is at least 75 percent sure of is decided and recorded with the source `assistant`; it
needs no later review. What happens to a choice it is less sure of depends on the run and on what the choice binds:

- A work item with an interview, run with the owner present: the choice is asked in a plain chat round.
- A work item without an interview, or an autopilot run: the choice is recorded as `noted` when it binds nothing
  else, which means no other row, task, decision or work item reads it and changing it later touches only its own
  work item. Otherwise it is recorded as `proposed`. Full autopilot decides every choice and marks none `proposed`
  or `noted`.
- A choice from a round the owner has not answered is recorded as `proposed` in any run that decides it, whatever it
  binds.

A work item without an interview stays delegated while it is implemented: its open choices are settled by the run
under the rule above.

Serious matters stop every run: loss that reverting cannot restore, spending money, secrets or credentials, sending
anything outside the machine, and changing files outside the repository.

## Why

An owner who skips the interview trusts the model to pick the path, and one who is interviewed wants the real
toss-ups asked. A `proposed` row waits for the owner's review, which protects work that other work depends on. A
choice that binds nothing else needs its doubt kept in the record, but no review slot. Rejected: delegating only when
the order carries a special word; asking the unsure choices in one round even without an interview; one level for
every unsure choice, which fills the review queue with choices that nothing depends on.

## Consequences

Later skills use the same threshold and the same three sources: `assistant`, `noted` and `proposed`. `proposed` comes
from a delegated run for a choice that binds something else, and from any run for a choice of an unanswered round.
Such rows stay open for the review of proposed decisions. `noted` rows are listed for information and are not
reviewed. A later change to what "binds" means changes this decision.
