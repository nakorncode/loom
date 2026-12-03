---
work_item: 20261203-1554-roadmap-next-mode
created: 2026-12-03T16:04:52+07:00
base: f0e8baedbb3f7ae1a4f31716d7d330fa4d768cfc
verdict: pass
---

# Review: Recommend the next roadmap item without starting it

## Checked

- Spec: every acceptance item was checked by reading the skill text and the copies, and by running the
  tests. `node --test tests/*.test.mjs` gives 120 tests, 120 pass, 0 fail. The copies under `.agents`
  and `.claude` are identical to `skills/loom-roadmap`. The Next section writes nothing, checks open or
  active rows first, then the first `none` row, then the nothing-ready answer; the stage commands match
  the validator's stage rule (`workStatuses`).
- Standards: the changed text and identifiers are English. Skill sources are edited in `skills/` and the
  copies were refreshed by `scripts/sync-skills.mjs`. No adapted material was added, so no attribution
  line was needed.

## Findings

| # | Finding | Severity | Resolution |
|---|---|---|---|
| F1 | `docs/ROADMAP.md` row R5 changed to the work item id and status, and no task owns that file. | minor | accepted debt: the roadmap refresh required by the repository's rules rewrites this row. |
| F2 | Step 1 of the Next section lists `open` or `active` specs and a missing spec, and says done or dropped rows are skipped; a spec with any other status is not named. | minor | accepted debt: the wording matches the validator's stage rule and contradicts nothing. |
| F3 | The new test checks that the phrases appear, not their order, so the order in the Next section is untested. | minor | accepted debt: the spec asked for phrase checks only. |

## Accepted debt

- F1, F2 and F3 above. None changes behaviour, and each is recorded with its reason.
