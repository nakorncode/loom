---
id: 20261208-2010-retro-advises-through-research-records
status: in-force
superseded_by: none
created: 2026-12-08T20:10:00+07:00
work_item: 20261208-1953-loom-retro-skill
---

# The retro skill advises through research records and changes nothing else

## Decision

The loom-retro skill writes only its research records under `docs/research/`, one per stack judgment,
through the research skill. It never edits a decision record, a spec, the roadmap, the glossary or any
source, and it adds no script, hook or generated file to a repository. A roadmap row, a decision or a spec
that follows from one of its judgments is written by the owner, by hand.

## Why

A stack judgment is advice. A roadmap row or a draft decision written by the advisor could bind later work
before the owner has decided, which is the risk the handoff names. Writing only research records keeps every
choice with the owner. Rejected: letting the skill add a roadmap row, which reads as a plan the owner did
not choose; and letting it draft a decision record, which can bind before the owner decides.

## Consequences

Later work that lets the skill write anything else needs a new decision that replaces this one. A stack
change that the owner accepts is then recorded as a decision or a work item, through the usual skills.
