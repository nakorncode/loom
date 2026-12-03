# loom

A small spec-driven workflow skill pack for coding agents. It gives a repository fixed-format
documents, a full decision history, and the same skills for every contributor, whichever agent
harness they use.

**Status: under construction. Not published yet, so nothing is installable from GitHub.**

## Why

When several people work on one repository, each driving a different agent, files appear and change
that nobody asked for, and the reasons behind a change are lost with the chat that produced it. loom
fixes where evidence lives, what shape it has, and what proves a task is done.

## What it will contain

| Skill | Job |
|---|---|
| `loom-init` | Sets up a repository; the only skill listed when installing the pack |
| `loom-shape` | Interviews you until the open decisions are settled |
| `loom-spec` | Turns settled decisions into a spec and its tasks |
| `loom-do` | Works one task at a time, with one commit per task |
| `loom-spec-and-do` | Writes the spec and does the work in one run |
| `loom-research` | Investigates one question against primary sources |
| `loom-handoff` | Records a session so another one can continue it |
| `loom-equip` | Manages the skills a repository shares with its contributors |

The first release targets Claude Code, Codex and OpenCode.

## The flow

Plan with `loom-shape`, then either run `loom-spec-and-do`, or `loom-spec` followed by `loom-do`. A
run stops only for an undecided question, a blocked task, work outside a task's paths, and before
anything is pushed.

## Design

The spec for loom is the first work item of this repository:
[docs/work/20261203-0801-build-loom/spec.md](docs/work/20261203-0801-build-loom/spec.md).

## Credits

Parts are adapted from [mattpocock/skills](https://github.com/mattpocock/skills) (MIT).

## Licence

[MIT](LICENSE)
