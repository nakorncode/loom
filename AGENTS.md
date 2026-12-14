# loom

A skill pack that keeps a project's goal, plans, knowledge and history as documents, for one owner who may
not be a developer.

## Rules

- Write every file, commit message and identifier in English.
- Skill sources are in `skills/`. This repository holds no installed copy.
- loom is instructions only: add no hook, validator or other checker.
- Use the repository's configured noreply `user.email`.
- Adapted material keeps its attribution line: `Adapted from mattpocock/skills (MIT).`
- `CHANGELOG.md` is written at release time from the commits since the release baseline.
- Check a change with `node --test tests/*.test.mjs`; run one test file while working and the whole suite
  before a merge. CI runs the same command on every push to `main` and on every pull request.
- A change to `skills/loom-init/templates/loom.md` raises the number in its first line, and
  `docs/LOOM.md` follows it.

## loom

Read `docs/LOOM.md` before you start any work in this project, and follow it.
