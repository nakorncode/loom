---
id: 20261205-1545-delegate-open-choices-when-the-interview-is-skipped
status: in-force
superseded_by: none
created: 2026-12-05T15:45:00+07:00
work_item: none
---

# Ask the owner when unsure after an interview, and delegate the open choices when the interview is skipped

## Decision

A choice the assistant is at least 75 percent sure of is decided and recorded with the source
`assistant`; it needs no later review. What happens to a choice it is less sure of depends on the run:

- A work item with an interview, run with the owner present: the choice is asked in a plain chat round.
- A work item without an interview: the interview is optional, and skipping it delegates the run. The
  spec and implement steps ask nothing, record the choice with a source starting with `proposed` and go
  on. The work item stays delegated while it is implemented.
- An autopilot run: the choice is recorded as `proposed`. Full autopilot decides every choice and marks
  none `proposed`.

Serious matters stop every run: loss that reverting cannot restore, spending money, secrets or
credentials, sending anything outside the machine, and changing files outside the repository.

## Why

An owner who skips the interview trusts the model to pick the path, and one who is interviewed wants
the real toss-ups asked. Rejected: delegating only when the order carries a special word; asking the
unsure choices in one round even without an interview.

## Consequences

Later skills use the same threshold and the same two sources. `proposed` comes only from a run that was
delegated: autopilot, or a work item without an interview. Such rows stay open for the review of
proposed decisions.
