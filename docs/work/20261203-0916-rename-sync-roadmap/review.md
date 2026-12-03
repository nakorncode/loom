---
work_item: 20261203-0916-rename-sync-roadmap
created: 2026-12-03T10:30:00+07:00
base: 8759a7cb594fa28f96cc6a90c91fefb80508f181
verdict: changes-required
---

# Review: clearer names, a roadmap, one sync command and a safer first release

## Checked

- Spec: read and partly run by a read-only reviewer over the diff from the base.
- Standards: the repository rules, applied to the same diff.

## Findings

| # | Finding | Severity | Resolution |
|---|---|---|---|
| F1 | The roadmap command rewrites cells of tables with a wrong header and of fenced examples | blocking | fix task 07 |
| F2 | The sync command can delete outside the skill folders through a crafted lock entry name | minor | fix task 07 |
| F3 | The equip helper and the validator can run a Git program planted in a repository | minor | fix task 07 |
| F4 | Wildcard ownership that cannot overlap is refused | minor | fix task 07 |
| F5 | A broad allowlist pattern turns off the skill drift check | minor | fix task 07 |
| F6 | Setup can overwrite an existing pack skill that is not in the lock file | minor | fix task 07 |
| F7 | A decision record in force still uses an old skill name | minor | fix task 07 |
| F8 | The roadmap skill runs the interview although the combined skill is called the only one that chains | minor | fix task 07 |

## Accepted debt

- none yet
