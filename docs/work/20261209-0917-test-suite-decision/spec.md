---
id: 20261209-0917-test-suite-decision
status: active
created: 2026-12-09T09:17:00+07:00
kind: chore
---

# Keep the structural tests, drop the wording tests, and state the test command as a decision

## Problem

The suite has 170 tests in 15 files. Many of them pin a sentence of a skill, so a sentence that is wrapped or reworded
fails a test even when the behaviour is the same. Several failures in this repository's recent runs came from wording
alone. The tests that check what a user notices, such as copies that differ from their source, names missing from the
managed block, the changelog format and the sync script, catch real breakage and stay.

## Decisions

| # | Decision | Why | Source |
|---|---|---|---|
| D1 | In the seven files of acceptance item 1, a test that pins the wording of a skill, a template or a reference is removed. A test is wording when its assertions match a phrase, a sentence or a word in such text. A test that checks the shape of a document (its headings, its frontmatter keys, its table columns, the order of its sections), reads a copy, the managed block, the changelog or the roadmap, lists names, runs a command, or reads the file system stays. A check of a character or markup rule over a file, such as no Thai text or no HTML comment, stays; a check of a word or a phrase is wording. A test that holds both kinds keeps its structural assertions only, and is renamed to say what remains. | The wording tests break on every edit of a sentence; the structural tests guard what a user notices. | Interview round 1, Q1, option A: the owner's words "all recommended", 2026-12-09. |
| D2 | The remaining tests keep the same command, `node --test tests/*.test.mjs`, and CI runs it on every push to `main` and on every pull request, on Ubuntu with Node 22. | The check that CI keeps is the same command, on fewer tests. | Interview round 1, Q1, option A: the owner's words "all recommended", 2026-12-09. |
| D3 | Line 21 of `AGENTS.md` keeps the command in one line and points to the decision record `docs/decisions/20261209-0951-test-command-and-ci.md`, which says what the tests are for and what CI keeps. | An agent reads `AGENTS.md` at the start of a session and needs the command there; the reason and the CI scope go in the decision. | Interview round 1, Q2, option A: the owner's words "all recommended", 2026-12-09. |
| D4 | The changelog gets no entry, and the managed block is not changed. | The tests belong to the repository and are not installed by `loom-init`, so no user of the pack can notice the change. | assistant: the tests are not in the installed skills, and the block carries no test command. |
| D5 | Each task names every test it removes and every test it keeps that a reader could take for wording, with the reason, in its notes. | The owner can check the removal from the notes without reading the diff. | assistant: a removed test is otherwise invisible in the review. |

Withdrawn: removing only the largest wording files (interview option B); keeping every test and changing only the rule
(option C); moving the whole command out of `AGENTS.md` (option B of Q2) and removing the rule altogether (option C of
Q2).

## Classification

Each test of the seven files was read against D1 by the Explore agent and checked by the lead on the borderline cases.
The result, per file, with the tests that stay:

| File | Tests before | Kept | Kept with wording assertions removed | Removed |
|---|---|---|---|---|
| `tests/autopilot.test.mjs` | 40 | 0 | 2 | 38 |
| `tests/reporting.test.mjs` | 24 | 3 | 2 | 19 |
| `tests/delegated.test.mjs` | 15 | 0 | 1 | 14 |
| `tests/order-flow.test.mjs` | 11 | 1 | 2 | 8 |
| `tests/lean-skills.test.mjs` | 9 | 1 | 3 | 5 |
| `tests/handoff.test.mjs` | 6 | 0 | 0 | 6 (the file is deleted) |
| `tests/skills.test.mjs` | 38 | 34 | 3 | 1 |

The suite goes from 170 tests to 79. The other eight test files keep their 27 tests. Task 02 names the tests of
autopilot and reporting, task 03 those of delegated and order-flow, and task 04 those of lean-skills, handoff and
skills.

## Acceptance

- [ ] The wording tests of `tests/autopilot.test.mjs`, `tests/reporting.test.mjs`, `tests/delegated.test.mjs`,
  `tests/order-flow.test.mjs`, `tests/lean-skills.test.mjs`, `tests/handoff.test.mjs` and `tests/skills.test.mjs` are
  removed by the rule of D1, and each task's notes name them; proof: the notes of tasks 02, 03 and 04.
- [ ] Every structural test of the suite still exists and passes; proof: the tester runs `node --test tests/*.test.mjs`
  and reports no failure.
- [ ] Line 21 of `AGENTS.md` keeps the command and points to the decision; proof: read.
- [ ] The decision record exists with status `in-force` and this work item in its frontmatter; proof: read.
- [ ] The review verdict is `pass`.

## Out of scope

- The skill texts themselves, the managed block, the copies and the changelog.
- The changelog, fixtures, init-guard, link-skills, package, release, retro and sync test files: they are not changed.
  Acceptance item 1 names seven files, and the round 1 answer named the same seven. A text assertion that a file outside
  those seven holds stays, and the review may name it as a follow-up.

## Technical shape

Test files lose the tests that match wording, and the rule of `AGENTS.md` gets one pointer. No code changes and no change
to any skill.

## Registration points

- README skill table: not touched; no skill changes.
- Install lines of loom-init: not touched.
- Managed block of the instruction file and its template: not touched.
- Copies and lock file from the sync: not touched; no skill source changes.
- CHANGELOG: not touched, per D4.
- GLOSSARY.md: not touched; no term is settled here.
- Tests that name skills: the wording tests of the seven files above are removed by tasks 02 to 04; the structural tests
  stay in place.
- Decision record: task 01 owns `docs/decisions/20261209-0951-test-command-and-ci.md`, and `AGENTS.md` line 21.

## Risks and unverified facts

- A structural test may be mistaken for a wording test. The notes of each task name every kept test that a reader could
  take for wording, so the review can check the classification.

## Provenance

- Interview `docs/work/20261209-0917-test-suite-decision/interview.md`, round 1, both questions answered with "all
  recommended" on 2026-12-09.
- The roadmap row R44 says "replace the test-command rule in AGENTS.md by a decision". The owner chose option A of Q2,
  which keeps the command in `AGENTS.md` and points to the decision. The row text is left as the owner wrote it; this
  spec and its decision are the record of what was chosen.
