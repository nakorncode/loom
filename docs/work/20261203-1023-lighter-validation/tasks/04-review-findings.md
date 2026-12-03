---
id: 04
status: done
blocked_by: [03]
owns: [skills/loom-init/scripts, skills/loom-init/references, tests/init.test.mjs]
verify: node --test tests/*.test.mjs
---

# Fix the review findings on opt-in CI

## Goal

Findings F1 to F9 of the review are resolved.

## Acceptance

- [x] Setup and the protection reference state what an existing GitLab pipeline needs.
- [x] Setup never removes a job file that a pipeline still includes, and says which CI files it kept.
- [x] Off is saved as a value the earlier setup reads as off.
- [x] Tests cover findings F3 to F7 and F9.

## Notes

GitLab behaviour: https://docs.gitlab.com/ci/yaml/ and https://docs.gitlab.com/ci/jobs/job_rules/

## Evidence

```
$ node --test tests/*.test.mjs
ℹ tests 117
ℹ pass 117
ℹ fail 0
exit 0
```
