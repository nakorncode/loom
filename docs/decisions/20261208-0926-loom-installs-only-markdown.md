---
id: 20261208-0926-loom-installs-only-markdown
status: in-force
superseded_by: none
created: 2026-12-08T09:26:00+07:00
work_item: 20261208-0925-loom-release-skill
---

# loom installs only Markdown, judges no document, and finishes work in one of three modes

## Decision

A repository set up with loom holds only Markdown from loom: the skills and their templates, the loom
block of the instruction file, and the lock file that the skills CLI writes. loom installs no script,
validator, commit hook, CI check, config file, allowlist or generated page, and needs no Node in the
repository. No tool judges loom's documents; the skills carry the rules as instructions.

The skills read and write loom's own places: `docs/work/`, `docs/decisions/`, `docs/research/`,
`docs/handoff/`, `docs/ROADMAP.md`, `docs/RELEASE.md` and `GLOSSARY.md`. They leave every other file
alone, and stray planning files elsewhere are discouraged by instructions only. The one addition is a
release run of `loom-release`, which also changes the files its release guide names, such as a version
field or a changelog, and creates the tag. The instruction file names the check for the repository's own
code, and the review runs it.

`loom-implement` works one task at a time, with one commit per task, on the branch `loom/<id>` in the
checkout; there are no worktrees and no parallel task runs. A task keeps to the paths in its `owns`.

The finish mode is the line `Finish mode:` in the loom block, `commit-branch` when missing, and the
user's words may choose another for one run. `do-nothing` leaves the finished code uncommitted on the
work branch. `commit-branch`, the default, commits and leaves the branch, and asks before pushing or
opening a pull request. `commit-branch-merge` fast-forwards the default branch, stops on anything unsafe
and never pushes. A push always waits for the owner.

## Why

The scripts weighed more than the work they guarded: 210 KB of JavaScript in every repository (86.5
percent of a Rust project's language statistics), a Node requirement on every contributor, a hook that
failed without it, and rules about evidence and generated pages that an agent working freely does not
need. The owner sets the bounds by instruction, and Git undoes a mistake. Rejected: keeping the
validator as an option, a setting that chooses how strict the check is, shipping it as a package that CI
downloads, and a validator that needs no Node.

## Consequences

Nothing enforces a rule against a contributor who ignores it; review and the owner do. Later work must
not add a script, hook or generated file to a repository without a new decision. Three finish modes are
read by setup, autopilot, implement, review and release, and any other value stops the run. A report
keeps its headings and labels each acceptance item `ran`, `read` or `person`, with no evidence folder.
