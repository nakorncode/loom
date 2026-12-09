---
work_item: 20261209-0917-test-suite-decision
created: 2026-12-09T09:17:00+07:00
---

# Interview: Keep the structural checks, drop the wording tests, and state the test command as a decision

## Facts

| Fact | State | Source |
|---|---|---|
| The suite has 170 tests in 15 files. | verified | `node --test tests/*.test.mjs`: 170 pass in the last run of this session. |
| 298 lines in the test files call `assert.match` or `assert.doesNotMatch`. How many of them read skill text was not counted. | verified for the line count; unverified for the split | grep count over `tests/*.test.mjs`. |
| CI runs `node --test tests/*.test.mjs` on every push, on Ubuntu with Node 22. | verified | `.github/workflows/test.yml`, line 17. |
| The test-command rule is line 21 of `AGENTS.md`, in the Rules section, outside the loom block. The block itself runs from line 24 to line 57. | verified | `AGENTS.md` lines 21, 24 and 57. |
| Two test failures in this session came from wording: a phrase split across a line, and a pinned block version. | verified | test runs of R41 and of R39 in this session. |
| The largest wording files are the autopilot tests (40 tests) and the reporting tests (24 tests). | verified | count of `^test(` per file. |

## Rounds

### Round 1

Question Q1, title: "Drop the tests that pin the wording of skills, and keep the structural tests, yes?"

The suite is 170 tests in 15 files. Most of the wording pins check a sentence in a `SKILL.md` file, and they fail each
time a sentence is wrapped or reworded, even when the behaviour is the same. The structural tests check things that
break for a user: copies that differ from their source, names missing from the managed block, the changelog format,
the sync script and the package. The question is how much of the wording guard to remove.

- **A:** Remove the tests that pin skill wording (in the autopilot, reporting, delegated, order-flow tests and the
  wording parts of the lean-skills, handoff and skills tests), and keep the structural tests. CI runs the rest on
  every push, with the same command.
  - Purpose: stop failures that come from rewording, and keep the checks that catch broken copies and names.
  - Pros: far fewer failures on a text edit; the suite runs faster; what remains is cheap to read.
  - Cons / risk: a sentence removed by mistake is no longer caught by a test; the review has to catch it.
- **B:** Remove only the two largest wording files, the autopilot tests (40) and the reporting tests (24), and keep
  the others.
  - Purpose: remove most of the churn with a small change.
  - Pros: smaller change; the remaining wording pins still guard the other skills.
  - Cons / risk: the rewording failures continue in the other files, and the choice of which files to drop is arbitrary.
- **C:** Keep every test. Only the rule in `AGENTS.md` changes.
  - Purpose: keep the full guard.
  - Pros: no test is lost.
  - Cons / risk: the churn from rewording stays, and every text change still needs a test edit.

➡️ **Recommend: A** because most of the breakage comes from wording, and the structural tests guard what a user
notices. What A gives up is an automatic check that a sentence still exists; the loom review covers that. Choose B if
you want to keep most of the guard for the other skills.

Question Q2, title: "Keep the one-line test command in `AGENTS.md`, and move its reason into a decision, yes?"

Line 21 of `AGENTS.md` is the rule to run `node --test tests/*.test.mjs` and to run the whole suite before a merge. The
row R44 asks to replace this rule by a decision. An agent reads `AGENTS.md` at the start of every session, so the
command has to stay visible there.

- **A:** The rule stays as one line in `AGENTS.md` with the command, and points to a decision record that says what
  the tests are for and what CI keeps.
  - Purpose: agents still see the command; the reason and the scope of CI are recorded in one place.
  - Pros: the rule is short and the decision carries the detail.
  - Cons / risk: the rule and the decision can drift apart if one is edited alone.
- **B:** The whole rule moves into a decision record, and `AGENTS.md` keeps only a pointer to it.
  - Purpose: follows the row R44 wording exactly.
  - Pros: one place for the rule.
  - Cons / risk: agents must follow the pointer to learn the command.
- **C:** The rule is removed from `AGENTS.md`, and CI alone runs the suite.
  - Purpose: fewest rules.
  - Pros: nothing to keep in step.
  - Cons / risk: a change is checked only after it is pushed, and agents get no local command.

➡️ **Recommend: A** because the command must be visible to an agent at the start of a session, and the decision holds
what the owner needs to know about CI. Choose B if you want `AGENTS.md` to hold only pointers.

## Decisions

| # | Question | Chosen | Round |
|---|---|---|---|
| D1 | Q1: remove the tests that pin wording and keep the structural tests (option A) | A, all recommended: "all recommended", 2026-12-09 | 1 |
| D2 | Q2: keep the one-line test command in AGENTS.md and move its reason into a decision (option A) | A, all recommended: "all recommended", 2026-12-09 | 1 |
