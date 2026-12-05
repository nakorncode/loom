---
id: 20261203-1423-merge-after-implement
status: done
created: 2026-12-03T14:23:40+07:00
kind: feature
---

# Choose whether a finished work item is merged right away

## Problem

After a work item passes review, its branch waits for a person to merge it. Someone working alone
spends an extra turn on every piece of work, while a team may need that wait.

## Decisions

| # | Decision | Why | Source |
|---|---|---|---|
| D1 | How a work item finishes is a repository setting asked at setup, and the user's words may choose otherwise for one run. | Set once, shared by everyone in the repository. | interview round 1, Q1 |
| D2 | The modes are `branch`, the default and today's behaviour, and `merge`. | A separate pull request mode would repeat `branch`, which already asks to push and open one. | interview round 1, Q2; the user's answer on 2026-12-03 to keep two modes |
| D3 | In `merge` mode a passing review merges without asking, and the report lists the proposed decisions. | The mode is chosen to avoid being stopped. | decision record 20261203-1430-finish-by-branch-or-merge |
| D4 | The merge is a fast-forward into the default branch only; the run stops and asks when that branch has moved or other commits would come along. | Only reviewed work reaches the default branch. | interview round 1, Q4 |
| D5 | loom never pushes after a merge; with a remote it prints the push command and asks nothing. | The user pushes themselves. | interview round 1, Q5 |
| D6 | The merged work branch is deleted with the safe delete. | Finished branches do not pile up. | interview round 1, Q6 |
| D7 | This repository finishes by merging. | Its maintainer works alone. | interview round 1, Q2 |
| D8 | The setting is named `finish`, setup takes it as an option of the same name, and a repository without it behaves as `branch`. | Existing setups change nothing. | reviewed by the user, 2026-12-05 |
| D9 | The default branch is the remote's head when known, otherwise the local main or master; when that is unclear the run asks. | The setting needs no branch name to keep up to date. | reviewed by the user, 2026-12-05 |
| D10 | With a remote the run fetches first and also stops when the local default branch is behind it or the fetch fails. When Git refuses a step, the branch is left and the refusal reported. | A merge onto a stale branch cannot be pushed. | reviewed by the user, 2026-12-05 |
| D11 | This work item itself finishes by merging once its review passes. | It carries out D7 without a further question. | reviewed by the user, 2026-12-05 |

Withdrawn: merging by default; a third pull request mode; merge commits; merging back into another
source branch; pushing after a merge.

## Acceptance

- [x] Setup accepts the finish option with `branch` or `merge`, saves it, keeps it on a rerun, treats
      a missing value as `branch` and refuses any other value.
- [x] The setup skill asks how finished work is handled and recommends `branch`.
- [x] The implement skill describes both modes, the per-run override, the checks before merging, the
      safe delete and that nothing is pushed after a merge.
- [x] The combined skill lists an unsafe merge among its stops.
- [x] This repository's installed skills match their sources and its setting is `merge`.
- [x] The README states the two modes.
- [x] The decision index lists the new records in place of the two they replace.
- [x] `node --test tests/*.test.mjs` and `node .loom/validate.mjs check` pass.

## Out of scope

- Pushing automatically, merge commits and merging into a branch other than the default.
- Opening a pull request without asking.
- Enforcing the mode in the validator.

## Technical shape

Setup holds the setting and is tested through its command line. The behaviour itself is skill
instructions, followed by the agent. This repository takes the new copies through its sync command.

## Risks and unverified facts

- Whether an agent follows the merge checks is proven only by use; this work item's own finish is the
  first trial.
- A repository whose hosting rules require pull requests will refuse a push of a locally merged
  default branch; setup advice has to say so.

## Provenance

- Interview: `interview.md` in this work item.
- Decision records: 20261203-1430-finish-by-branch-or-merge, 20261203-1431-end-with-commands-and-finish-stops.
