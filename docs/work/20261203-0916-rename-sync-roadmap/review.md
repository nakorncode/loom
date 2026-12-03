---
work_item: 20261203-0916-rename-sync-roadmap
created: 2026-12-03T10:30:00+07:00
base: 8759a7cb594fa28f96cc6a90c91fefb80508f181
verdict: pass
---

# Review: clearer names, a roadmap, one sync command and a safer first release

## Checked

- Spec: every acceptance item, by a read-only reviewer reading the diff from the base and running
  the validator and sample tests, and by the full suite after the fixes (104 of 104 passed on
  Windows). A second read-only reviewer then read the fixes of task 07 and found F9 to F11. The
  fixes of task 08 were checked by the full suite (113 of 113 passed on Windows).
- Standards: the repository rules, applied to the same diff.

## Findings

| # | Finding | Severity | Resolution |
|---|---|---|---|
| F1 | The roadmap command rewrites cells of tables with a wrong header and of fenced examples | blocking | fixed in task 07 |
| F2 | The sync command can delete outside the skill folders through a crafted lock entry name | minor | fixed in task 07 |
| F3 | The equip helper and the validator can run a Git program planted in a repository | minor | fixed in task 07 |
| F4 | Wildcard ownership that cannot overlap is refused | minor | fixed in task 07 |
| F5 | A broad allowlist pattern turns off the skill drift check | minor | fixed in task 07 |
| F6 | Setup can overwrite an existing pack skill that is not in the lock file | minor | fixed in task 07 |
| F7 | A decision record in force still uses an old skill name | minor | fixed in task 07 |
| F8 | The roadmap skill runs the interview although the combined skill is called the only one that chains | minor | fixed in task 07 |
| F9 | Wildcard folder ownership no longer overlaps files inside it, a regression from task 07 | blocking | fixed in task 08 |
| F10 | A prose line starting with inline code reads as an unclosed fence and skips the roadmap check | minor | fixed in task 08 |
| F11 | No test covers the planted Git program for the validator | minor | fixed in task 08 |

## Accepted debt

- A setup rerun keeps a locally edited locked skill but still ends with the drift check failing until
  the skill is allowlisted or restored.
- The package runner starts inside the repository being set up, so that repository's own package
  settings or installed packages may influence which `skills` package runs. Read, not tried.
- No model has run the renamed skills or the roadmap skill.
- An allowlist pattern written inside a skill folder, such as one ending in `**/*.md`, exempts every
  skill under that folder from the drift check.
- Two differing copies of an unlocked pack skill, in a repository that already has an allowlist, make
  setup end with a failing check until they are reconciled or allowlisted.
- A local handoff record that is excluded from Git still names the old skills.
