---
name: loom-spec
description: Write a work item's spec and task files from settled decisions, and record decisions that bind later work. Use when the user asks for a spec, a task breakdown, or to record or replace a decision.
license: MIT
metadata:
  internal: true
---

# loom-spec

Turn what is settled into documents. Templates are in `templates/` beside this file. Documents are
English; chat in the user's language.

Adapted from mattpocock/skills (MIT).

## 1. Gather

Use the work item's `interview.md` and the conversation. When `docs/decisions/INDEX.md` exists, read
the decisions in force for the area you touch. List anything still undecided.

Weigh each choice the user has not made. When you are at least 75 percent sure of your recommendation,
decide it and give it the source `assistant`; it needs no later review. When you are less sure, ask it:
put every such choice into one round of plain chat text, in the round format of
`../loom-interview/SKILL.md` with `S1`, `S2` in place of `Q1`, each with a recommendation, then end the
turn and wait. Record each answer with the user's words and the date as its source. Send the user to
`loom-interview` instead when the choices form a tree. A caller that runs without the user, such as
`loom-autopilot`, states how to record such a choice in place of asking.

## 2. Spec

Write `docs/work/<id>/spec.md` from `templates/spec.md`, reusing the interview's folder or creating
`YYYYMMDD-HHmm-<slug>`. Done when every decision names its source, every acceptance item can be
checked, and the text holds no code blocks or source paths. An acceptance item may name a command
inline.

## 3. Tasks

Write one file per task in `tasks/NN-slug.md` from `templates/task.md`, numbered from `01`.

- Each task is a narrow, complete slice that one session can finish and verify.
- `blocked_by` lists task numbers; the graph has no cycle.
- Open tasks never own the same path or a folder containing another's path.
- `verify` is one command line, unquoted, that fails now and passes when the task is done. Name the
  test file or the expected result, because a test runner that finds no tests also exits 0.
- Every spec acceptance item is covered by some task.

## 4. Decisions that outlive the work item

A choice that another work item would have to respect or reopen gets `docs/decisions/<YYYYMMDD-HHmm-slug>.md` from
`templates/decision.md`, and the spec row names it as source instead of repeating it. To replace a
decision, keep the old file, set its `status: superseded` and `superseded_by`, then run
`node .loom/validate.mjs index`.

## 5. Activate

When nothing is left undecided, set the work item `status: active`; no separate approval is needed.
When `docs/ROADMAP.md` exists, run `node .loom/validate.mjs roadmap` first. Then run
`node .loom/validate.mjs check` and fix every problem. An undecided question keeps it `open`:
write it under the spec's "Risks and unverified facts" section as a line starting with `undecided:`,
then ask it; remove the line once answered.

Called from `loom-spec-and-implement`: return to that skill now. Otherwise summarize the spec and
tasks and list the decisions with the source `assistant`, for information.

## Next step

End with one recommended command and at most two alternatives, each on its own line in a code block
and written for the harness in use: `/name` in Claude Code, `$name` in Codex, `@name` in OpenCode.
Add the work item id when there is one. Start none of them yourself.

Unless called from `loom-spec-and-implement`, recommend `loom-implement <id>`. An alternative is
`loom-interview <id>` when a decision should be reopened.
