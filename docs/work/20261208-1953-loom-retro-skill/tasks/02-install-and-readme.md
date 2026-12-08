---
id: 02
status: done
blocked_by: [1]
owns: [skills/loom-init/SKILL.md, README.md, tests/retro.test.mjs]
---

# Install loom-retro and name it in the README

## Goal

`loom-init` installs `loom-retro` with the other pack skills, and the README skills table names it.

## Acceptance

- [x] Both install commands in the loom-init instructions, the bash form and the PowerShell form, name
  `loom-retro` after `loom-release`, the last name before the `-a` option; the sentence after them that counts
  the skills other than loom-init says fourteen.
- [x] The README skills table has one row for `loom-retro`, placed after the `loom-research` row, with a
  one-line purpose in the same style as the other rows.
- [x] `tests/retro.test.mjs` asserts that the folder of the skill has its instruction file, that both
  install commands name it, and that the README table names it.
- [x] `node --test tests/retro.test.mjs` and `node --test tests/order-flow.test.mjs` pass.

## Notes

Change only the three owned paths. The order-flow test requires the README to name every skill folder, so
it fails until the README row exists. Run one test file at a time while working, with the output sent to a
file. Run the full suite once at the end of this task, in the foreground with a 600000 ms timeout, and read
its totals from the file.

- Retro test file: 3 pass, 0 fail. Order-flow test file: 11 pass, 0 fail.
- Full suite: 153 pass, 1 fail. The one failure is `references to sibling skills resolve, and the managed block names every repository skill`, expected until AGENTS.md names loom-retro (owner decision).
- Test (b) filters lines to those with `--skill `, because the prose line 29 of loom-init also holds the install string.
