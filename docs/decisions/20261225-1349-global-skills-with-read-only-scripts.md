---
id: 20261225-1349-global-skills-with-read-only-scripts
status: in-force
superseded_by: none
created: 2026-12-25T13:49:12+07:00
work_item: 20261225-1347-documents-match-the-code
---

# loom serves one owner, who installs every loom skill globally, and a skill may carry a read-only script

## Decision

loom is for one person who may not be a developer. Every skill carries the `loom-` prefix and is installed
globally with the `skills` CLI, which also covers each harness's folder. No project holds a copy of a loom
skill or a lock file of one, and loom ships no installer. A project may hold skills of its own, as
`20261220-1416-project-skills` says. A project holds `docs/LOOM.md`, and its `AGENTS.md` and
`CLAUDE.md` only point at it. loom puts no script, hook, check or config file of its own into a project, apart
from lines in `.gitignore`; a project skill the owner asked for may carry a script.

Most rules are instructions that the model follows. Where a rule is mechanical, a script inside the skill that
uses it is preferred over an instruction. Such a script only reads, needs nothing but Node and Git, runs when a
skill says so, and leaves judgment about meaning to the model.

The number in the marker that opens `docs/LOOM.md` is never lowered: `loom-init` leaves a file with a higher
number than its template as it is. Every change to the template raises the number.

A skill that would be wrong to start on its own says so in its frontmatter, and in `agents/openai.yaml`
for Codex: `loom-init`, `loom-autopilot`, `loom-confirm`, `loom-spec` and `loom-improve`.

## Why

The owner found skills inside each project hard to manage, and has no contributors. Rejected: keeping
repository copies; a plugin or installer of loom's own.

The owner asked for scripts after a long project whose documents drifted from its code: instructions alone had
let through amended decisions that were never merged and a plan of almost 400 lines. Rejected: keeping
loom instructions only; a Git hook or CI check placed in each project.

## Consequences

A personal install can be older or newer than a project; only the marker number guards that. Setup has no
harness question. Without Node, the model does the comparison by reading and says so.
Projects set up by the earlier layout are moved by hand.
