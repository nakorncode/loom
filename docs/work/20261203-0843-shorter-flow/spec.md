---
id: 20261203-0843-shorter-flow
status: active
created: 2026-12-03T08:43:44+07:00
kind: feature
---

# Plan, then just do it: a shorter loom flow

## Problem

After a first real run the user found the flow unclear and not simple enough: each step waited for
another approval, and no single command went from a settled plan to finished work.

## Decisions

Source `reply` is the user's reply of 2026-12-03 to the design shown in the reviewing session, relayed
to the building session: "send it" (translated from Thai).

| # | Decision | Why | Source |
|---|---|---|---|
| D1 | When the interview is settled, `loom-shape` offers a lettered choice: write the spec and do the work, or write the spec only. A handoff is still offered when a fresh session fits. | Replaces typing an exact word. | reply, approved |
| D2 | `loom-spec` does not wait for approval: it activates the work item, summarizes and names the next command. | An extra stop with nothing new to decide. | reply, approved |
| D3 | Invoking `loom-do` approves the work item. | Asking to do the work is the approval. | reply, approved |
| D4 | A new skill, `loom-spec-and-do`, writes the spec and tasks and works them through review in one run, reusing the two skills instead of repeating them. | Plan, then do. | reply, approved |
| D5 | A run stops to ask only for an undecided question, a blocked task, a change outside a task's owned paths, and before pushing or opening a pull request. Choices the agent made itself do not block and are listed in the final report. | The user checks them before merging. | reply, approved |
| D6 | Every loom skill ends by naming one clear next step. | The flow was unclear. | reply, approved |

Withdrawn: the approval wait after the spec, and the exact-word gate after the interview.

## Acceptance

- [ ] The pack holds eight skills, listing it shows `loom-init` only, and setup installs the other seven.
- [ ] No loom skill waits for approval of a spec or for an exact word.
- [ ] Every loom skill ends by naming one next step.
- [ ] A run of the new flow in a scratch project closes a work item without an approval stop and reports
      the proposed choices.
- [ ] This repository's installed copies, lock file and instruction block match the pack.

## Out of scope

- Pushing, publishing and pull requests.
- A second-harness run, which stays with the build work item.

## Technical shape

Skill text changes plus one new skill folder that points at its two siblings. The setup script, the
instruction block and the tests follow the new skill list.

## Risks and unverified facts

- Whether a small model follows the sibling references is checked by the scratch run.

## Provenance

- The user's feedback after the first real run, relayed by the reviewing session.
