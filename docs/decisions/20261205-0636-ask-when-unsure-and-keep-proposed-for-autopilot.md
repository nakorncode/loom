---
id: 20261205-0636-ask-when-unsure-and-keep-proposed-for-autopilot
status: in-force
superseded_by: none
created: 2026-12-05T06:36:34+07:00
work_item: 20261205-0636-decision-flow-and-skill-goals
---

# Ask the owner when unsure, and mark a decision proposed only in an unattended run

## Decision

A choice the assistant is at least 75 percent sure of is decided and recorded with the source
`assistant`; it needs no later review. A choice it is less sure of goes to the owner: a run with the
owner present asks it in a plain chat round, and an unattended autopilot run records it as `proposed`.
Full autopilot decides every choice and marks none `proposed`. Serious matters stop every run.

## Why

Attended runs marked every own choice `proposed` and went on, so the owner met dozens of rows after the
work was already merged. The owner wants questions during the work and a review list only for real
toss-ups left by an unattended run. Rejected: marking every own choice; never recording the assistant's
choices.

## Consequences

Later skills use the same threshold and the same two sources. Only autopilot writes `proposed`.
