---
id: 06
status: dropped
blocked_by: [05, 08]
owns: [.loom, .agents, .claude, .github, AGENTS.md, GLOSSARY.md, skills-lock.json]
verify: node .loom/validate.mjs check
---

# Run loom-init on this repository

## Goal

This repository uses loom, and a fresh clone needs no skill setup.

## Acceptance

- [ ] A fresh clone is used from at least two harnesses.

## Notes

Blocked on a person running one skill with a model in each of two harnesses.

Done on 2026-12-03: setup ran on this repository with its recommended options, and in a fresh clone
the check passed, the hook file was executable, and both Claude Code 2.1.334 and OpenCode 2.3.0
listed the six repository skills with no skill setup. Neither ran a skill: the headless Claude Code
run was not logged in, and OpenCode's default model asked for an API key. Codex is not installed.

The lock file records the local source `.`; install from GitHub again after publishing.

Update, 2026-12-03: the user ran shape, spec and do in Claude Code with the model
`claude-haiku-5-5` in a fresh clone of commit f751fe8, with no skill setup. This closed a work item
with a passing review, one decision record and four commits; a read-only look at the clone
reconfirmed the commits, the statuses and a passing check. The model and the typed replies are as
reported by the reviewing session from the session transcript. That clone had no local Git identity,
so its branch must stay out of this repository. There is no evidence yet of a run in a second
harness, so the task stays blocked.

Update, 2026-12-03: the user chose to skip the second-harness run for now and to try other
harnesses personally. The check is not met and this task stays open to it, but it no longer blocks
publishing.

Dropped on 2026-12-03 (work item `20261203-0916-rename-sync-roadmap`): trials in other harnesses
are closed for now, because there is no access to them. The acceptance item above was never met. The
spec lists it as withdrawn and the roadmap keeps it as a deferred item.

## Evidence
