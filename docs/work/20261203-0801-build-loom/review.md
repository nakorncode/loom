---
work_item: 20261203-0801-build-loom
created: 2026-12-03T15:02:47+07:00
base: a814011
verdict: changes-required
---

# Review: Build loom: one workflow and fixed-format documents for every contributor

## Checked

- Spec: every item in the Acceptance section was checked against the tree at HEAD, with the
  commands run and the tests passing (`node --test tests/*.test.mjs`: 119 pass, 0 fail;
  `node .loom/validate.mjs check`: documents ok; `npx --yes skills add nakorncode/loom --list`:
  lists loom-init only).
  - Holds: `loom-init` on an empty repository and a second run; an existing `CLAUDE.md` gains only
    the import line; a repository with existing documents passes after setup; setup lists what each
    harness received; a rerun upgrades an older validator and keeps a newer one; a staged malformed
    document is refused; a work item cannot be `done` without a passing review; skill copy drift is
    reported; a superseded decision needs a successor; the CI command refuses a misnamed record on a
    clone with no hook; no published file names a machine-local path or a personal email address.
  - Partly verified: each of the other eight skills installs by name (only the listing was run);
    a misnamed document is refused, but files elsewhere being accepted has no test name; the
    index content and a stale index have no test; a pull request that changes the validator or the
    workflow is flagged (only the allowlist has a test).
  - Unverified: branch protection and code owners recommended with CI on; one full cycle in a scratch
    project; the cycle ends at the commit with no remote; the cycle ends with a printed step without
    the GitHub CLI; every skill works with no agent profile installed; the personal-data scan is shown
    before the repository is created.
- Standards: the repository rules in AGENTS.md, applied to `a814011..HEAD`. Commit prefixes are
  `docs:` and `feat:`; all commits use the noreply author address; the text added is English.

## Findings

| # | Finding | Severity | Resolution |
|---|---|---|---|
| F1 | Seven acceptance items are unverified and five are partly verified (see Checked). | blocking | Open: verify them as new tasks, or record them as accepted debt with the user's agreement. |
| F2 | Task 07 is `done` with the scan item ticked, but its Evidence holds only the install listing. | blocking | Open: add the scan commands and their printed results to task 07's Evidence, or untick the item. |
| F3 | Commit `8cb7b69` rewrites README.md and commit `30ea3e7` moves R7 and R8 in the roadmap. Both were made outside the flow of task 07, which owns only README.md. | minor | Accepted debt: the README change is documentation this work item needs, and the roadmap change follows the work item's status. Both are recorded here. |
| F4 | The local default branch is behind the work branch, and the remote `main` is at `8cb7b69`, not at the latest task commit. | minor | Open until the merge: after the merge, the user runs the push command that loom prints. |
| F5 | The folder `docs/work/20261203-1344-equip-invocation-router/` is empty and untracked. | minor | Left alone: it is not part of the commits and holds no file. |

## Accepted debt

- None yet. F1 and F2 need the user's decision before this review can pass.
