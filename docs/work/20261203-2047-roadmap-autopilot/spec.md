---
id: 20261203-2047-roadmap-autopilot
status: active
created: 2026-12-04T06:56:55+07:00
kind: feature
---

# Add loom-autopilot and loom-review-proposed

## Problem

Every roadmap item today needs an interview round before its spec and implementation. A person who
has planned several items must answer a round for each one and keep the run going by hand.

Two skills are missing. One runs chosen roadmap items to the end without interview rounds. The other
lets a person review and change the `proposed` decisions that such runs leave behind.

## Decisions

| # | Decision | Why | Source |
|---|---|---|---|
| D1 | Add a new skill `loom-autopilot`. `loom-roadmap` stays human-led. | The autonomy differs; the human flow stays unchanged. | Interview round 1, Q1 |
| D2 | The run takes named roadmap ids and runs them in the given order. When the target is unclear it asks what to run and recommends an order. It never picks rows itself. | Bounds the cost and the scope of a run. | Interview round 1, Q2; round 2 answer |
| D3 | An undecided question is decided by the run, recorded as `proposed`, and the run continues. No question stops the run. | The run must finish each item unattended. | Interview round 2, Q6 and Q7 answers |
| D4 | Each item ends with a fast-forward merge under the existing merge rules before the next item starts. | Reuses the safe merge path. | Interview round 1, Q4 |
| D5 | The run continues until every named row is done, blocked, or a hard stop is reached. The user starts it with a goal that the user types. The run prints, each turn, the status that goal names. | The goal judge reads the conversation, not the repository. | Interview round 1, Q5; round 2, Q12 |
| D6 | Each item runs in the same session with auto-compaction on. Task-level subagents do the implement and review steps. No subagent starts another subagent. | Verified workable today; the user's global rules forbid nesting unless asked. | Interview round 2, Q8 |
| D7 | Open questions of each work item are kept in a `questions.md` file inside that item's folder. | Easy to find, and no change to the documents layout. | Interview round 2, Q9 |
| D8 | The `proposed` rows stay in the spec's decision table as the record. `questions.md` lists the rows that need review. | One record, with an index for review. | `proposed`: the assistant's choice, awaiting the user's confirmation |
| D9 | The review skill is named `loom-review-proposed`. | The name says what it does. | Interview round 2, Q10 |
| D10 | Hard stops stay: before any push, pull request or remote creation, and when a merge is not safe. | The repository rule wins over the no-stop preference. | Interview round 2, Q13; the repository's AGENTS.md |
| D11 | Other existing stops stay: a blocked task, a change outside a task's owned paths, and a path a task owns that holds uncommitted changes the run did not make. | Protects the user's uncommitted work. | `proposed`: the assistant's choice, derived from the existing stop list, awaiting the user's confirmation |
| D12 | Every decision can be revisited and reverted afterwards. The review skill reverts only after the user says yes. The run report lists the commits in order so that a stacked run can be reverted in parts. | Reversibility is the safety net for D3. | Interview round 2, Q11 |
| D13 | Both new skills are listed in the managed skill table of the repository's agent instructions, and in its template. | A user finds the skills where the other skills are listed. | `proposed`: the assistant's choice, awaiting the user's confirmation |

Withdrawn:

- a severity gate on decisions (superseded by D3);
- a separate skill named `loom-resolve`;
- a central questions file for the whole repository;
- the model setting its own goal;
- one fresh session per item;
- a separate interview round for each item.

## Acceptance

- [ ] The `loom-autopilot` skill exists with the required frontmatter and a description that says when to use it. Checked by the task that writes it.
- [ ] The `loom-review-proposed` skill exists and lists `proposed` rows across all work items. Checked by the task that writes it.
- [ ] The `loom-autopilot` text states the stops of D10 and D11, the per-item merge of D4, the no-nesting rule of D6, and the status line of D5. Checked by reading the task's evidence.
- [ ] The `loom-review-proposed` text runs no revert without the user's yes. Checked by reading the task's evidence.
- [ ] The installed copies of both skills match their sources after the sync. Checked by the sync task.
- [ ] The skill list in the managed table and the tests name both new skills, and the tests pass.
- [ ] `node .loom/validate.mjs check` passes after the work.

## Out of scope

- The trial run of two small roadmap rows. It follows this work item as its own step.
- Changes to `loom-implement` and `loom-spec-and-implement`.
- A roadmap row for this topic.
- Any push, pull request or remote creation.

## Technical shape

Two new skill sources, one template table entry in the managed block, and the test lists that name the
skills. The installed copies are refreshed by the repository's sync command, never edited by hand. No
program code changes.

## Risks and unverified facts

- Whether the validator accepts a `questions.md` file inside a work item folder is unverified. The
  trial run settles it. If the validator rejects the file, a line in the allow file is needed, with the
  user's agreement.
- Whether the sync command writes copies beyond the two agent folders is unverified. The sync task
  checks the files it changes.
- Whether the sync command can run here is unverified, because it calls the package runner over the
  network. If it fails, the sync task restores the copies with git and stops to ask.
- No question is left undecided; the `proposed` rows above await confirmation only.

## Provenance

- The interview record of this work item, rounds 1 and 2, and the research on the goal feature recorded
  in it.
