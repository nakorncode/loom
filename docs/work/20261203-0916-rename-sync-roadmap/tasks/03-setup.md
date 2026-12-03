---
id: 03
status: open
blocked_by: [02]
owns: [skills/loom-init/scripts, tests/init.test.mjs]
verify: node --test tests/init.test.mjs
---

# Setup: findings 1, 2, 3, 4 and 6, and the new skill list

## Goal

A setup run never destroys user work, silences hooks or runs a planted program.

## Acceptance

- [ ] Adding a harness keeps a locally edited skill.
- [ ] A locked third-party skill gains its missing copy and setup succeeds.
- [ ] An unpaired marker in the instructions file stops setup before any write.
- [ ] Any active hook in the clone keeps setup from changing the hook path.
- [ ] On Windows a package runner planted in the repository is not run.
- [ ] Setup installs the eight repository skills by their new names.

## Notes

The per-clone command in the managed block warns that it replaces hooks in the Git hooks folder.

## Evidence
