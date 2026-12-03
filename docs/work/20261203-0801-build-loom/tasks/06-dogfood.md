---
id: 06
status: blocked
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

## Evidence
