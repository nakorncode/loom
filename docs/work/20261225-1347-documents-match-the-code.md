---
status: done
created: 2026-12-25T13:47:16+07:00
---

# A project's documents keep matching what was built

## Problem

In a long project (lenbonto: 275 commits, 18 decisions, 41 work files) the goal and the decisions came to
contradict the code, no decision was ever replaced, binding choices made in chat had no record, and small
work left no reason behind. Nothing in loom compares finished work with the documents.

## Decisions

| # | Decision | Why |
|---|---|---|
| D1 | loom may carry a read-only script inside a skill; it still puts no script, hook or check into a project | The owner: "Prefer a script check over an instruction wherever the rule is mechanical". This replaces the rule "instructions only" |
| D2 | One new skill, `loom-audit`, holds the script; `loom-do` and `loom-review` run it too | One place for the mechanical rules |
| D3 | The script finds shape problems and lists the decisions to read; the model judges whether one contradicts the code | A script cannot judge meaning |
| D4 | A commit that changes anything besides loom's own documents has a line `Why: <reason>` in its body | A fixed line can be checked by a script |
| D5 | A replaced decision is still deleted, not kept as superseded | `20261206-0925-delete-replaced-decisions` stands |
| D6 | The goal is changed to match only what the owner asked for; a contradiction the model caused is fixed in the work | The goal is the owner's to set |

## Done when

- [x] Small and large work compare the change with the goal and the decisions before closing, in the same commit.
- [x] A binding choice made in chat becomes a decision record at once, by a rule that holds in every session.
- [x] The `Why:` line is required, and the script reports a commit without it.
- [x] `loom-review` does not pass work whose documents contradict the code.
- [x] `loom-audit` reports stale decisions, open work without a result, overtaken choices, a long plan and a missing glossary.
- [x] The script, run on lenbonto, reports its known problems and changes nothing there.
- [x] `node --test tests/*.test.mjs` passes.

## Tasks

- [x] T1 The script and its tests. Files: `skills/loom-audit/scripts/check-docs.mjs`, `tests/check-docs.test.mjs`. Check: `node --test tests/check-docs.test.mjs`, and a run on lenbonto.
- [x] T2 The skill, the rules and the registration. Files: `skills/loom-audit/SKILL.md`, `skills/loom-do/SKILL.md`, `skills/loom-review/SKILL.md`, `skills/loom-spec/SKILL.md`, `skills/loom-next/SKILL.md`, `skills/loom-init/templates/loom.md`, `docs/LOOM.md`, `docs/GLOSSARY.md`, `AGENTS.md`, `README.md`, `tests/skills.test.mjs`, and a decision that replaces `20261221-1415-global-skills-for-one-owner`. Check: `node --test tests/*.test.mjs`.

## Result

2026-12-25. Finished work is now compared with the goal and the decisions before it closes, and
`loom-audit` checks a whole project. To use it, update the installed skills, then run `loom-init` in a project
to refresh its `docs/LOOM.md` to version 21.

- Compare before closing, small and large work: read. `loom-do` section 6.
- Binding choice in chat recorded at once: read. `docs/LOOM.md` and `loom-do` section 3.
- `Why:` line required and reported by the script: ran, in the tests.
- `loom-review` fails on a contradiction: read.
- The audit reports the five kinds of problem: ran, in the tests.
- The script on lenbonto: ran; 3 decisions without a header, a plan of 397 lines, 19 waiting choices, one of
  them possibly overtaken, and one open work file. `git status` there was the same before and after the first
  run.
- `node --test tests/*.test.mjs`: ran, 63 of 63 passed.

One review covered both tasks and the whole, and found ten problems. All were fixed, and the fixes were
checked by the lead with tests and by reading, not by a second reviewer. No agent has yet followed the new
rules in real work, and the script was run on Windows only until CI runs it on Linux.
