---
id: 20261210-0735-setup-prefix-means-run-once
status: in-force
superseded_by: none
created: 2026-12-10T07:35:00+07:00
work_item: 20261210-0735-guided-flow-and-setup-skills
---

# The prefix loom-setup- names a skill that runs once per repository, and loom-init keeps its name

## Decision

A skill named `loom-setup-<topic>` settles one thing at the start of a repository's life, such as its
vision or its stack. `loom-init` keeps its name and does not join the group.

## Why

The owner chose the prefix so that a one-time skill is not mistaken for an everyday one. `loom-init` is not
one-time: it is run again to update, repair or reconfigure a repository. It is also the name in the install
command and the only skill a person installs for their own agent, so a rename would leave an old copy under
the old name on every machine that has it. Rejected: `loom-setup-init` and `loom-setup-repo`.

## Consequences

A new skill takes the prefix only when it is meant to run once. A skill that is run again later keeps a
plain name.
