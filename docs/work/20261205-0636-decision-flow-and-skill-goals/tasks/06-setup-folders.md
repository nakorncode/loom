---
id: 06
status: open
blocked_by: []
owns: [skills/loom-init, tests/init.test.mjs]
verify: node --test tests/init.test.mjs && node -e "if(!require('fs').readFileSync('tests/init.test.mjs','utf8').includes('creates the document folders'))process.exit(1)"
---

# Create the document folders at setup

## Goal

A repository has its places for documents and evidence as soon as setup finishes.

## Acceptance

- [ ] Setup creates `docs/work`, `docs/decisions`, `docs/research` and `docs/handoff`, each kept in Git
      by a placeholder file, and leaves existing folders as they are.
- [ ] The placeholders are part of the setup commit and pass the validator.
- [ ] A test named for it (`creates the document folders`) covers a first run and a rerun.
- [ ] The skill text says what setup creates.

## Notes

Decision S7. The test file takes about a minute.

## Evidence
