---
id: 20261203-0801-build-loom
status: done
created: 2026-12-03T08:01:03+07:00
kind: feature
---

# Build loom: one workflow and fixed-format documents for every contributor

## Problem

Several people work on one repository, each driving a different agent. Agents create and edit files
nobody asked for, planning notes scatter across folders, and the reason for a change disappears with
the chat that produced it.

A repository needs one place for evidence, one shape for each document, a history of every decision,
and the same skills for every contributor without per-person setup.

## Decisions

Source `D<n>` is the numbered decision of the design interview of 2026-12-03. Source `brief` is the
rebuild brief written after that interview. Source `proposed` was not discussed in the interview:
approving this spec decides it. In later work items, a `proposed` choice does not block and is
checked by the person who merges (decision record
20261203-0845-asking-for-the-next-step-is-the-approval). Source `review` is the spec review of
2026-12-03. A row citing `review, approved` was added or changed after the first approval and
approved by the user on 2026-12-03 (reply "approved, send it", translated from Thai, given in the
reviewing session and relayed to the building session). Source `shorter-flow` is the work item
`20261203-0843-shorter-flow`, whose decisions the user approved the same day. Source
`rename-sync-roadmap` is the work item `20261203-0916-rename-sync-roadmap`, which renamed three
skills, added the roadmap skill and withdrew the trial in a second harness. Source
`lighter-validation` is the work item `20261203-1023-lighter-validation`, which limited the check to
loom's own documents and made CI opt-in.

### Settled

| # | Decision | Why | Source |
|---|---|---|---|
| S1 | The skills are `loom-init`, `loom-interview`, `loom-spec`, `loom-implement`, `loom-spec-and-implement`, `loom-research`, `loom-handoff`, `loom-equip` and `loom-roadmap`. There is no router skill. | A short, prefixed set avoids name collisions; one combined run was asked for after the first real use. | D1; shorter-flow, approved; rename-sync-roadmap |
| S2 | Installing the pack lists only `loom-init`. It installs the other eight into the target repository, where they are committed. | A contributor who clones needs no setup. | D2; shorter-flow, approved; rename-sync-roadmap |
| S3 | Distribution uses the `skills` CLI in copy mode with a committed lock file. loom ships no installer. | An own installer is code to maintain. | D3 |
| S4 | The first release supports Claude Code, Codex and OpenCode. | These are the harnesses to be served first. | D4 |
| S5 | `loom-init` is a short text interview in chat with lettered options, a recommendation and loose answers. It asks which harnesses and which extras: local commit hook (default on), CI check for GitHub or GitLab (default off), agent profiles (default off). Running it again changes nothing that is already right. | Setup stays readable in any harness and is safe to repeat. | D5; lighter-validation |
| S6 | Agent profiles are optional, prefixed `loom-`, and name no model unless the repository owner picks one. Every skill works without them. | Contributors are not locked to a vendor or a plan. | D6 |
| S7 | Repository documents are English only. Chat follows the user's language. No skill hard-codes headings in another language. | One readable history for a mixed team. | D7, brief |
| S8 | The validator is one Node file with no dependencies, run by the local hook and by CI where it is chosen. | One rule set, nothing to install. | D8; lighter-validation |
| S9 | The validator checks only loom's own documents and the skill copies. It does not judge code or files elsewhere. `loom-init` seeds the allowlist with existing documents in loom's folders that do not follow the layout. | One pattern for records, without getting in the way of a repository. | D9; lighter-validation |
| S10 | `loom-interview` embeds the maintainer's customised grilling round format, with attribution to mattpocock/skills (MIT). | The format is proven and the pack must not depend on a personal skill. | D10 |
| S11 | Every decision record is kept. A replaced one is marked superseded and links its successor. A separate command generates a short index of the records in force, and the validator refuses a stale one. | Full history without making an agent read dead decisions. A commit hook that writes files is awkward and CI cannot write. | D11; review, approved |
| S12 | `loom-implement` works one task at a time, one commit per task, with no parallel mode and no worktrees. | The first release favours predictability. | D12 |
| S13 | `loom-implement` works on one branch per work item and asks before pushing or opening a pull request. A person merges. A repository without a remote stops at the commit. | Outward actions stay with people. | D13 |
| S14 | Specs and tasks exist only as files in the repository. Issue trackers are a possible later mode. | One source of truth. | D14 |
| S15 | The repository is published as `nakorncode/loom`, public from the first push. | Others install from it and read it as the example. | D15 |
| S16 | Commits use the account's GitHub noreply address, configured for this repository only. | A public history carries no personal address. | D16 |

### Document model

| # | Decision | Why | Source |
|---|---|---|---|
| M1 | A work item is a folder named `YYYYMMDD-HHmm-<slug>` holding one spec, one file per task and a review record. | Sorts by time and keeps one effort together. | brief |
| M2 | `status` in frontmatter is the only record of progress. Nothing is moved or archived. | Two trackers drift apart. | brief |
| M3 | A task names what blocks it, which paths it owns and the command that verifies it. It closes only with that command's real output as evidence. | No claim without proof. | brief |
| M4 | A spec contains no source paths and no code, and every decision names its source. | Paths go stale; an unsourced decision was made by nobody. | brief |
| M5 | The interview record separates verified facts from unverified ones. | A guess must not harden into a decision. | brief |
| M6 | Work item status is `open` (written, not yet ready or started), `active` (set by `loom-spec`, or by invoking `loom-implement`), `done` or `dropped`. Task status is `open`, `claimed`, `blocked`, `done` or `dropped`. | Progress is visible in the file, and asking for the work is the approval. `claimed` marks work in progress; others see it only once the branch is pushed. | reviewed by the user; review, approved; shorter-flow, approved |
| M7 | A work item whose tasks are all `done` or `dropped` still needs its review record before it can be `done`. | The previous pack routed finished tasks past the review. | brief, proposed |
| M8 | A decision that binds later work gets its own record outside the work item; the spec points to it. Decisions local to one work item stay in its spec. | Written once, and the index stays short. | reviewed by the user, 2026-12-05 |
| M9 | Beside work items the repository holds only decision records, research records, handoff records and a glossary. Research and handoff records name their work item and can be superseded. | A fixed set is what makes the validator possible. | brief, proposed |
| M10 | `loom-init` writes one managed block in `AGENTS.md`. It makes `CLAUDE.md` import `AGENTS.md`; an existing `CLAUDE.md` gains only that line. | Claude Code skips `AGENTS.md` when a `CLAUDE.md` exists. | brief |
| M11 | Decision, research and handoff records are named `YYYYMMDD-HHmm-<slug>`, like work items. | Sequential numbers collide across branches. | review, approved |

### Behaviour

| # | Decision | Why | Source |
|---|---|---|---|
| B1 | Each template has one owning skill, and each skill refers to its own files in a way that still resolves after installation. | Copied templates drifted and some references broke. | brief |
| B2 | The skills and validator need only Git, Node and the `skills` CLI. The GitHub CLI is optional: without it `loom-implement` prints the manual push and pull request steps. | The previous pack needed a search tool without saying so. | brief, proposed; review, approved |
| B3 | `loom-init` copies the validator into the target repository, where it is committed. The validator carries a version; running `loom-init` again replaces an older copy and keeps a newer one. | The hook and CI must work on a fresh clone, and a copy needs an upgrade path. | reviewed by the user; review, approved |
| B4 | A commit check judges the content being committed, not the working tree. | A fixed working copy must not let a broken commit through. | brief |
| B5 | `loom-equip` offers find, add, create, check, remove and update. Before the user approves a third-party skill it shows that skill's scripts and requested permissions. | A repository skill runs on every contributor's machine. | brief |
| B6 | Before creating a skill, `loom-equip` applies a creation gate that includes a name-collision check. | A personal skill of the same name silently wins in Claude Code. | brief, proposed |
| B7 | `loom-init` and `loom-equip` report personal skills that would shadow a repository skill, and remove them only on request. | Leftover global copies confuse results. | brief, proposed |
| B8 | After the last task, the session running `loom-implement`, or the `loom-reviewer` profile when present, checks the diff from the branch point against every acceptance item and the repository's written rules, and writes the review record. A blocking finding becomes a task. The person who merges is the independent review. | A required record needs a stated content and author. | review, approved |
| B9 | Where CI is chosen, it runs the validator over the whole checkout on pull or merge requests and on pushes to the default branch, and `loom-init` recommends requiring that check through branch protection where the hosting plan allows it. | It is the only layer that binds a contributor who never enabled the hook, and it costs the owner. | review, approved; lighter-validation |
| B10 | The allowlist is `.loom/allow`: one pattern per line, `*` within a folder, `**` across folders, `#` comments, read from the content being checked. CI flags every pull request that changes the allowlist, the validator or the loom workflow, and `loom-init` recommends code owners for them. The flag informs; required review is the control, because a pull request can also change the workflow. | An agent can edit the allowlist to pass. | reviewed by the user; review, approved |
| B11 | After setup `loom-init` tells the user, for each chosen harness, which files it received, how to prepare it and how to use its orchestration features. Every harness gets the shared skills and `AGENTS.md`. Claude Code also gets its skill copies and the import line. Claude Code and OpenCode get agent profiles only when chosen; Codex gets no profile file in this release. | Contributors need to know how to run the workflow in their own harness. | review, approved |

Withdrawn: a router skill, a combined spec-and-do skill (D1, reinstated by shorter-flow); an own installer, APM (D3); a graphical
setup (D5); parallel tasks and worktrees (D12); an issue tracker as the store (D14).

## Acceptance

Install and setup

- [ ] Listing the pack from GitHub shows `loom-init` only, and each of the other eight installs by name.
- [ ] `loom-init` initializes an empty scratch repository, and a second run leaves no change.
- [ ] In a repository that already has a `CLAUDE.md`, the only change to that file is the import line.
- [ ] Right after setup, a repository with existing documents passes the validator.
- [ ] For each chosen harness, setup ends by listing what that harness received and giving its setup and
      orchestration advice.
- [ ] With CI on, setup recommends branch protection for the CI check and code owners for the
      allowlist, the validator and the workflow.
- [ ] Running setup again over an older validator updates it, and a newer one is kept.
Validator, each with a passing and a failing test, all passing on Windows

- [ ] A file inside loom's folders that is recorded in the allowlist is accepted.
- [ ] A misnamed document inside loom's folders is refused, and files elsewhere are accepted.
- [ ] A staged malformed document is refused even when the working copy is correct.
- [ ] A work item cannot be `done` without a review record.
- [ ] A repository skill whose copies differ from each other or from the lock file is reported,
      including a change made to one harness copy only.
- [ ] A superseded decision record without a successor link is refused, and the index lists exactly
      the records in force.

CI

- [ ] On a clone with no hook enabled, the opted-in CI check refuses a pull request that adds a
      misnamed record.
- [ ] A pull request that changes the allowlist, the validator or the loom workflow is flagged.

Workflow

- [ ] One shape, spec and do cycle completes in a scratch project: one commit per task, real evidence
      in each closed task, a review record, and a question before any push.
- [ ] In a repository without a remote, the cycle ends at the commit.
- [ ] Without the GitHub CLI, the cycle ends by printing the manual step.
- [ ] Every skill works with no agent profile installed.

Release

- [ ] The tree and the whole history are scanned for personal data and the user sees the result before
      the repository is created.
- [ ] No published file or commit names a machine-local location or a personal email address.

## Out of scope

- Harnesses other than Claude Code, Codex and OpenCode.
- Proving, after a fresh clone, that the repository skills work with a model in two harnesses. This
  was an acceptance item and was withdrawn unproven on 2026-12-03 (rename-sync-roadmap); only Claude
  Code was tried. It is a deferred roadmap item.
- Parallel task execution and worktrees.
- Specs or tasks stored in an issue tracker.
- Judging or formatting source code.
- Moving history, work items or decision records from the previous pack.
- Removing a user's global skills without being asked.

## Technical shape

The pack is nine skill folders, each carrying the templates it owns, plus one validator with its
tests. The validator is the main test seam: a repository state goes in, and refusals with reasons
come out.

Delivery order, each step ending on its check:

| Step | Work | Done when |
|---|---|---|
| 1 | Repository, licence, entry documents and this spec | the user approves the spec |
| 2 | Templates for work item, task, review, decision, research, handoff, glossary and allowlist | one example of each exists |
| 3 | Validator and tests | the validator acceptance list passes |
| 4 | `loom-init` | the install and setup checks that need no publishing pass |
| 5 | The other repository skills | the workflow checks pass |
| 6 | Run `loom-init` on this repository, then use a fresh clone | the fresh-clone check passes |
| 7 | Scan, ask, publish, install from GitHub | the release and listing checks pass |

## Unverified, and risks

- Hiding internal skills and running a skill without installing it were tried with version 1.10.0 of
  the `skills` CLI from a local source only. A GitHub source is unproven until step 7, after the
  repository is public. A temporary private repository could prove it earlier; creating and deleting
  one needs the user's approval.
- The lock file's restore command needs each extra harness named, and it misses an edit made only to
  the Claude Code copy. The validator's drift check covers this.
- Codex and OpenCode behaviour comes from their documentation until step 6.
- A project agent profile outranks a personal one in Claude Code by its documentation; for Codex and
  OpenCode this is not fully documented.
- Version 1.10.0 of the `skills` CLI requires Node 22.20.0 or later, read from its package metadata
  on 2026-12-03.

## Provenance

- Interview: `interview.md` in this work item, decisions D1 to D16, reproduced above as S1 to S16.
- Decision records for the choices that bind later work: see the index of decisions in force.
- Claude Code skill precedence: https://code.claude.com/docs/en/skills
- Claude Code instruction files: https://code.claude.com/docs/en/memory
- Harness setup research: record `20261203-0930-harness-setup`
- Alternatives surveyed: https://github.com/mattpocock/skills,
  https://github.com/Fission-AI/OpenSpec, https://github.com/microsoft/apm,
  https://github.com/vercel-labs/skills
