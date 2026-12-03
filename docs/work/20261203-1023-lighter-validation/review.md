---
work_item: 20261203-1023-lighter-validation
created: 2026-12-03T10:49:00+07:00
base: f6164cd
verdict: pass
---

# Review: check only the documents loom owns, and leave CI to those who ask for it

## Checked

- Spec: every acceptance item is exercised by the validator and setup tests (117 pass). Scratch runs
  of setup on a monorepo, an open-source shape, a documentation tree and a repository with its own
  hooks path passed with ordinary files added; only a misnamed new decision record was refused.
  Neither CI job was run on a hosting service.
- Standards: sources were edited and the copies refreshed by the sync script; documents are English;
  one commit per task; nothing pushed. A read-only reviewer examined the diff of tasks 01 to 03 and
  reported the findings below. The fixes of task 04 were checked by the session and its tests.

## Findings

| # | Finding | Severity | Resolution |
|---|---|---|---|
| F1 | The GitLab job uses the `test` stage; a pipeline that lists stages without it becomes invalid, and nothing says so | blocking | task 04 |
| F2 | Adding the include to a pipeline without workflow rules can give merge request pipelines holding only the loom job, and nothing says so | blocking | task 04 |
| F3 | Leaving GitLab removes the job file while the owner's pipeline still includes it | minor | task 04 |
| F4 | With the job file deleted by hand, switching off leaves the pipeline file setup wrote | minor | task 04 |
| F5 | An edited CI file kept on switch-off is not mentioned | minor | task 04 |
| F6 | A commented-out include counts as an include | minor | task 04 |
| F7 | A branch filter chosen without a remote head is not pointed out | minor | task 04 |
| F8 | The GitLab advice says nothing about reviewing changes to loom's controls | minor | task 04 |
| F9 | A saved value of off reads as on to the earlier setup script | minor | task 04 |

## Accepted debt

- The GitLab job keeps its test stage and merge request rules; an existing pipeline gets written
  advice instead of an automatic fit.
- The GitLab job prints no warning for changed controls.
