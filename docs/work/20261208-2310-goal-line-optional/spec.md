---
id: 20261208-2310-goal-line-optional
status: active
created: 2026-12-08T23:10:00+07:00
kind: chore
---

# Make the goal line of the autopilot optional

## Problem

The autopilot asks the owner to type a goal line as `/goal` before a run, so that a goal judge can keep the run
going. The owner must type it every time, and a run does not depend on it: each row ends with a status line, and
a run that stops early resumes from its files when the same command runs again. The instruction still reads as if
the run needs the line.

## Decisions

| # | Decision | Why | Source |
|---|---|---|---|
| D1 | The goal line is optional: the instruction says the owner may type it, and says that the run does not need it. | The status line already records done, blocked, next and stop, so no row depends on the judge. | assistant: the roadmap row R43, and the status-line rule of the autopilot. |
| D2 | A run that stops early resumes when the same command runs again, from its files. | The resume rule already exists, so the optional line needs no new mechanism. | assistant: the running-again section of the autopilot. |
| D3 | The text of the goal line and the rule N = 40 times the number of rows stay as they are. | The owner still needs a bound when they type the line, and the existing test pins both. | assistant: the test of the goal line. |
| D4 | The reference for other harnesses says the goal line is optional in its keep-going lines. | The reference is the place where a reader learns how a run is kept going. | assistant. |

Withdrawn: removing the goal line; changing the bound.

## Acceptance

- [ ] The autopilot's start section says the goal line is optional, and that a run resumes when the same command runs
  again; proof: the autopilot test passes.
- [ ] The goal line text and the N rule are unchanged; proof: the autopilot test passes.
- [ ] The keep-going line of the Claude Code harness in the reference says the goal line is optional; proof: the
  autopilot test passes.
- [ ] The two installed copies of the autopilot skill equal its source after the sync; proof: the hashes.
- [ ] The changelog names the change under Unreleased, in Changed; proof: the changelog test passes.
- [ ] The full suite passes; proof: the tester's totals.
- [ ] The review verdict is pass.

## Out of scope

- The status line, the set-aside rule and the full mode.
- Other harnesses' settings beyond the keep-going line of the Claude Code harness.

## Technical shape

Two text edits in the autopilot's start section and its reference, one test assertion, one changelog bullet, and the
sync of the two copies. Size: small. The lead makes the text and test edits directly.

## Risks and unverified facts

- none

## Provenance

- Roadmap row R43.
