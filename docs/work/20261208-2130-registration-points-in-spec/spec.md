---
id: 20261208-2130-registration-points-in-spec
status: active
created: 2026-12-08T21:30:00+07:00
kind: feature
---

# Name the registration points of a change in the spec, before the tasks

## Problem

A change to the pack often touches places outside its code: the skill table in the README, the install lines
of loom-init, the managed block of the instruction file and its template, the copies and lock file from the
sync, the changelog, and the tests that name skills. The spec does not list them, so a task can miss one, and
the miss shows only when a check fails. R39 showed it: its managed-block check failed at task 04, after
tasks 01 to 03 were done.

## Decisions

| # | Decision | Why | Source |
|---|---|---|---|
| D1 | The spec holds a section `Registration points`, written before the tasks. Each point is owned by a task, or marked not touched with its reason. | The places are known before any task runs, so a task that misses one shows in the spec. | assistant: the set-aside of R39, where the managed-block check was found only at task 04. |
| D2 | The points named are: the README skill table, the install lines of loom-init, the managed block of the instruction file and its template, the copies and lock file from the sync, the CHANGELOG, GLOSSARY.md, and the tests that name skills. | These are the places the pack keeps in step for each skill. | assistant: the header of the sync script says what the sync rewrites. |
| D3 | The rule is a written list that the writer and the reviewer read. No script checks it. | The roadmap's Lighter verification phase wants fewer checks, not more. | assistant: R44 and R45 in the roadmap. |
| D4 | One structural test pins the heading in the spec template and the rule's name in loom-spec. | The heading is the only part a test can check without pinning the wording. | assistant: the lean-skills test already checks headings of templates. |

Withdrawn: a script that checks the points (D3); a decision record for the rule, since the rule lives in the
loom-spec instructions and the record's section 4 applies only to choices that other work items must reopen.

## Acceptance

- [ ] loom-spec says that the spec names its registration points before the tasks are written, and that each
  point is owned by a task or marked not touched; proof: the lean-skills test passes.
- [ ] The spec template holds a `## Registration points` section; proof: the same test.
- [ ] The two installed copies of loom-spec equal its source after the sync; proof: the hashes of the three files.
- [ ] The changelog names the change under Unreleased, in Changed; proof: the changelog test passes.
- [ ] The full suite passes; proof: the tester's totals.
- [ ] The review verdict is pass.

## Out of scope

- loom-implement or loom-review reading the section, or gating a merge on it. That is a later change.
- The changes of R42 to R47, which are separate rows.

## Technical shape

A text change in loom-spec's instructions (sections 2 and 3) and in its spec template, one test assertion, one
changelog bullet, and the sync of the two copies. Size: small. The text tasks are written and run by the lead,
since they change skill text only; the one test assertion is a single-file edit that the lead makes directly.

## Risks and unverified facts

- none

## Provenance

- Roadmap row R41.
- The set-aside note of R39 in the roadmap: the managed-block check failed at task 04.
- The header of the sync script: it rewrites the copies and the lock file.
