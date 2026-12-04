---
id: 20261205-0637-sub-agents-follow-the-owners-profiles
status: in-force
superseded_by: none
created: 2026-12-05T06:37:00+07:00
work_item: 20261205-0636-decision-flow-and-skill-goals
---

# A loom skill picks sub-agents from the owner's configured profiles first

## Decision

When a loom skill delegates, it first uses an agent profile or role that the owner or the repository
has configured in the harness and that fits the work. When none fits, the assistant starts a general
sub-agent and states its role in the prompt. A task small enough to finish directly is done without a
sub-agent.

## Why

The owner's configuration already says which model and tools suit which work. Rejected: delegating
only to profiles with loom's own names; delegating every task.

## Consequences

Skills still work where no profile exists. A skill may name loom profiles as examples, never as the
only choice.
