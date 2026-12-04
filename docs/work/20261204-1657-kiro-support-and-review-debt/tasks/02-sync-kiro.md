---
id: 02
status: open
blocked_by: []
owns: [scripts/sync-skills.mjs, tests/sync.test.mjs]
verify: node --test tests/sync.test.mjs && node -e "if(!require('fs').readFileSync('tests/sync.test.mjs','utf8').includes('Kiro'))process.exit(1)"
---

# Let the repository's sync command serve Kiro

## Goal

The sync command refreshes Kiro's folder when Kiro is configured.

## Acceptance

- [ ] With `kiro` configured, the command passes `kiro-cli` to the skills CLI and refreshes every shared skill in
      `.kiro/skills`, and it fails when a copy is missing there afterwards.
- [ ] A skill that left the pack, or was renamed, leaves no copy in `.kiro/skills`; other repository skills there stay.
- [ ] Without `kiro` configured, the command does not delete the current skills in `.kiro/skills`.
- [ ] A test named with the word Kiro covers the first two items, and the whole test file passes.

## Notes

Decision P2 of the spec. The skills CLI names the Kiro target `kiro-cli`. The tests run the real package runner.

## Evidence
