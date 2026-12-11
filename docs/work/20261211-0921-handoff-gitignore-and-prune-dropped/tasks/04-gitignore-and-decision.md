---
id: 04
status: done
blocked_by: [03]
owns: [.gitignore, docs/decisions/20261211-0921-handoff-records-gitignored.md]
---

# Gitignore the handoff folder and record the exception

## Goal

The loom repository gets a `.gitignore` that lists `docs/handoff/`, and a decision record states that
this one config line is the exception to `20261208-0926-loom-installs-only-markdown`.

## Acceptance

- [x] `.gitignore` at the repository root is a new file whose only line is `docs/handoff/`.
- [x] `git check-ignore -v docs/handoff/example.md` prints `.gitignore:1:docs/handoff/` as the source.
- [x] `docs/decisions/20261211-0921-handoff-records-gitignored.md` has frontmatter `id: 20261211-0921-handoff-records-gitignored`, `status: in-force`, `superseded_by: none`, `created: 2026-12-11T09:21+07:00`, and `work_item: 20261211-0921-handoff-gitignore-and-prune-dropped`.
- [x] The decision record's Decision section says that `docs/handoff/` is listed in `.gitignore`, that this is the one config line loom writes, and that it narrows `20261208-0926-loom-installs-only-markdown`. Its Why section names the rejected options: a `.git/info/exclude` entry and storage outside the repository. Its Consequences section says later work must not add a second config line without a new decision.

## Notes

Text task: the lead writes it, per AGENTS.md. Use the decision template in `skills/loom-spec/templates/decision.md`.
The check is the suite run in task 05.
Run: `git check-ignore -v docs/handoff/example.md` printed `.gitignore:1:docs/handoff/`, so the root file is the source.
