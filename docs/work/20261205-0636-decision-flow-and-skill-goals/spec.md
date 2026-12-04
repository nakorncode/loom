---
id: 20261205-0636-decision-flow-and-skill-goals
status: active
created: 2026-12-05T06:36:34+07:00
kind: feature
---

# Ask during the work, review in one summary, and match each skill to its goal

## Problem

Runs with the owner present still marked every choice of their own as proposed and went on. The owner
met 57 rows afterwards, one dialog at a time, for work that had been merged. Keeping a row recorded
nothing for most work items, so the same rows came back, including rows already marked approved.

Several skills also fall short of what the owner expects of them: delegation looks only for loom's own
profiles, autopilot marks every choice, setup prepares no document folders, and the skill helper does
not ask how a new skill may be invoked.

## Decisions

| # | Decision | Why | Source |
|---|---|---|---|
| S1 | "Unsure" means less than 75 percent sure of the recommended option | The owner named 50/50 as unsure and 75/25 as sure; the range between needs a side | summary S1, unchanged when the owner started loom-implement, 2026-12-05 |
| S2 | With the owner present, unsure choices are asked in one plain chat round numbered S1, S2, and sure choices are recorded with the source assistant | The owner expected to decide during the work | summary S2, unchanged when the owner started loom-implement, 2026-12-05 |
| S3 | Full autopilot is the word full given to loom-autopilot, not a new skill | One skill keeps one set of run rules | summary S3, unchanged when the owner started loom-implement, 2026-12-05 |
| S4 | Serious matters that stop both autopilot modes are: losing data that reverting commits cannot restore, spending money, using secrets, anything sent outside the machine, and changing files outside the repository | The owner excluded serious matters without listing them | summary S4, unchanged when the owner started loom-implement, 2026-12-05 |
| S5 | After a review reply, loom-review-proposed records each keep and change in the spec row and commits only those files as one commit, without pushing | A keep that is not committed is lost | summary S5, unchanged when the owner started loom-implement, 2026-12-05 |
| S6 | The 27 rows the owner kept on 2026-12-05 and the 3 older rows already marked approved are recorded as reviewed; the other rows stay proposed | They were already answered | summary S6, unchanged when the owner started loom-implement, 2026-12-05 |
| S7 | Setup creates the folders for work items, decisions, research and handoffs, and no roadmap | The owner wants the structure ready; the roadmap stays optional | summary S7, unchanged when the owner started loom-implement, 2026-12-05 |
| S8 | The owner's remark that autopilot pulls the remaining research items means the remaining roadmap rows | Autopilot runs roadmap rows, and research records are not work lists | summary S8, unchanged when the owner started loom-implement, 2026-12-05 |
| S9 | The skill helper sets how a skill is invoked only for skills created in the repository | Editing an installed third-party skill breaks its locked hash | summary S9, unchanged when the owner started loom-implement, 2026-12-05 |
| S10 | loom-review-proposed replies with one long plain summary and waits; it opens no interactive question form | The owner wants to read what happened and answer in chat, as in an interview | the owner's words, 2026-12-05 |
| S11 | Choices are asked or marked proposed by how sure the assistant is, and full autopilot marks none | Only real toss-ups deserve the owner's time | decision record 20261205-0636-ask-when-unsure-and-keep-proposed-for-autopilot |
| S12 | Sub-agents follow the owner's configured profiles first, and tiny tasks are done directly | The owner's configuration states the priorities | decision record 20261205-0637-sub-agents-follow-the-owners-profiles |
| S13 | An interview may run research itself when a question rests on facts the assistant does not reliably know | Questions must be complete | the owner's words, 2026-12-05 |
| S14 | Repository skills are installed in the repository only, and the owner chooses implicit or explicit invocation | The skills serve one project | the owner's words, 2026-12-05 |

Withdrawn: a separate skill for full autopilot; keeping the one-row-at-a-time dialog.

## Acceptance

- [ ] The spec and implement skills ask unsure choices in an S-numbered plain round, record sure ones
      with the source assistant, and write no proposed row. Check: reading them
- [ ] The review skill for proposed decisions shows every open row in one plain summary numbered S1
      onward, with what happened, why, the effect and a recommendation, and accepts loose replies.
      Check: reading it
- [ ] A kept or changed row does not appear in the next review, with or without a question index.
      Check: reading the skill
- [ ] Autopilot marks proposed only when unsure, has a full mode that marks nothing, says so when it
      starts, stops on serious matters, and lists every remaining row when none is named.
      Check: reading it
- [ ] The implement, research, interview and autopilot skills choose sub-agents by the recorded order.
      Check: reading them
- [ ] The interview skill may run research and link the record. Check: reading it
- [ ] The skill helper asks implicit or explicit for a created skill and installs nothing globally.
      Check: reading it
- [ ] A first setup run creates the four document folders. Check: `node --test tests/init.test.mjs`
- [ ] The rows named in S6 no longer count as proposed. Check: the verify command of task 07
- [ ] The installed copies match their sources and the checks pass.
      Check: `node scripts/check.mjs main`

## Out of scope

- Changes to the validator.
- Reviewing the rows that stay proposed.
- The roadmap skill, which already treats the roadmap as optional.

## Technical shape

Most of the work is text in the skill instructions. Setup gains the folder creation and one test. One
task updates records of finished work items. The last task refreshes the installed copies and runs the
checks once.

The work is small: the lead edits the text tasks directly, runs each task's own short check, and runs
the full suite only once in the last task.

## Risks and unverified facts

- How each harness marks a skill as explicit-only is unverified; the skill helper task checks the
  official documentation first and covers only what it verifies.
- A stated percentage is the assistant's own judgement and cannot be tested.

## Provenance

- The owner's request and skill goals of 2026-12-05.
- Decision records 20261205-0636-ask-when-unsure-and-keep-proposed-for-autopilot and
  20261205-0637-sub-agents-follow-the-owners-profiles.
