---
id: 20261205-1210-accept-questions-file
status: active
created: 2026-12-05T12:10:00+07:00
kind: fix
---

# The check accepts the questions file that autopilot writes

## Problem

An autopilot run that leaves a proposed decision writes `questions.md` in the work item folder. The
check refuses that file, in the working tree and staged, so the run cannot commit it and a repository
with the commit hook cannot commit it either.

Without the file, reverting a work item depends on a commit list that exists only in the run's chat,
and the per-row review status is lost.

## Decisions

| # | Decision | Why | Source |
|---|---|---|---|
| D1 | The check accepts `questions.md` directly inside a work item folder; no allowlist line is needed | The file keeps the place that the autopilot design chose, and installed repositories get the fix with the validator, which an allowlist template would not reach | assistant |
| D2 | The check judges the file by its name only; it does not verify the table or the commit line | The autopilot skill writes the file, and the review skill already asks the user when the commit line is missing; a stricter check could block a commit during an unattended run | assistant |
| D3 | The validator version rises from 0.3.0 to 0.3.1; the package version and the release stay as they are | Rerunning setup replaces an older validator, and a release is its own step | assistant |
| D4 | The document layout in the agent instructions and in their template names `questions.md` | An agent reads that list to learn which files a work item may hold | assistant |

Withdrawn: shipping an allowlist pattern, because setup does not rewrite an existing allowlist;
keeping the commit list in the review record instead, because it reopens the autopilot design.

## Acceptance

- [ ] In a repository freshly set up by `loom-init`, the check passes with a `questions.md` that holds
      the decision table and the commit line. Check: `node --test tests/init.test.mjs`
- [ ] The check accepts the file in the working tree and staged, and still refuses it in a subfolder of
      a work item and in a work item that holds no spec or interview alone. A test fails without the fix.
      Check: `node --test tests/validate.test.mjs`
- [ ] The validator reports version 0.3.1, so that rerunning setup replaces an installed 0.3.0.
      Check: `node .loom/validate.mjs version`
- [ ] This repository's validator copy and agent instructions match their sources. Check:
      `node --test tests/skills.test.mjs`
- [ ] `node scripts/check.mjs main` passes.

## Out of scope

- A release, a version bump of the package, a push and a publish.
- Writing the missing questions files in the consumer repository.
- The wording of the autopilot skill about blocking review findings, and about a prescribed step that
  fails the check.
- A test that creates every file the skills tell an agent to write.

## Technical shape

One more accepted file name in the validator's work item layout. The validator tests run the shipped
validator on a copy of the sample repository, and the setup tests run the installed copy in a fresh
repository. This repository's own copy is refreshed by the sync command.

## Risks and unverified facts

- An installed repository gets the fix only after its owner has a copy of loom-init that ships
  validator 0.3.1. How that copy reaches the owner depends on a push or release, which is not part of
  this work.

## Provenance

- A handoff note from a consumer repository's autopilot run on 2026-12-05, kept outside this
  repository.
- Work item 20261203-2047-roadmap-autopilot, decisions D7 and D8 and its first unverified fact.
