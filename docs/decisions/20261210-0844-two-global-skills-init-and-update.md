---
id: 20261210-0844-two-global-skills-init-and-update
status: in-force
superseded_by: none
created: 2026-12-10T08:44:00+07:00
work_item: 20261210-0844-loom-update-skill
---

# A person installs loom-init and loom-update, and every other skill lives in the repository

## Decision

Every skill of the pack carries the `loom-` prefix. Installing the pack lists two skills, which a person
installs for their own agent: `loom-init` sets a repository up once, and `loom-update` updates, repairs and
reconfigures one that is set up. `loom-init` installs every other skill into the repository, where it is
committed. `loom-update` follows the steps and templates of `loom-init` and repeats none of them. Setup is a
short text interview. The skill folders under `skills/` are the list of the pack. No skill dispatches to
others on its own.

A repository skill named `loom-setup-<topic>` settles one thing at the start of a repository's life, such as
its vision or its stack. The two skills a person installs keep plain names.

## Why

A contributor who clones needs no setup, and a prefix makes a personal skill unlikely to shadow a repository
one. One name that both set up and updated confused users. The updater has to live with the person, because
a copy in the repository would be as old as the repository it updates. `loom-init` keeps its name although it
now runs once per repository: it is the name in installed copies and documents. Rejected: one skill for both;
`loom-updater`; `loom-setup-init`; a full copy of the setup steps in the updater.

## Consequences

A new repository skill carries the prefix, is hidden from listing and is named in the install commands of
`loom-init`. A change to the setup steps is made in `loom-init` only. A record names no list of skills that
goes stale.
