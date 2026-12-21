---
id: 20261221-1415-global-skills-for-one-owner
status: in-force
superseded_by: none
created: 2026-12-21T14:15:00+07:00
work_item: 20261221-1341-loom-improve
---

# loom serves one owner, who installs every loom skill globally

## Decision

loom is for one person who may not be a developer. Every skill carries the `loom-` prefix and is installed
globally with the `skills` CLI, which also covers each harness's folder. No project holds a copy of a loom
skill or a lock file of one, and loom ships no installer. A project may hold skills of its own, as
`20261220-1416-project-skills` says. A project holds `docs/LOOM.md`, and its `AGENTS.md` and
`CLAUDE.md` only point at it. loom puts no script, hook, check or config file of its own into a project, apart
from lines in `.gitignore`; a project skill the owner asked for may carry a script; the rules are instructions that the model follows.

The number in the marker that opens `docs/LOOM.md` is never lowered: `loom-init` leaves a file with a higher
number than its template as it is. Every change to the template raises the number.

A skill that would be wrong to start on its own says so in its frontmatter, and in `agents/openai.yaml`
for Codex: `loom-init`, `loom-autopilot`, `loom-confirm`, `loom-spec` and `loom-improve`.

## Why

The owner found skills inside each project hard to manage, and has no contributors. Rejected: keeping
repository copies; a plugin or installer of loom's own.

## Consequences

A personal install can be older or newer than a project; only the marker number guards that. Setup has no
harness question. Projects set up by the earlier layout are moved by hand.
