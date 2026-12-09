---
id: 03
status: open
blocked_by: [2]
owns: [tests/delegated.test.mjs, tests/order-flow.test.mjs]
---

# Remove the wording tests of delegated and order-flow

## Goal

Remove the tests that pin the wording of skills and the README in `tests/delegated.test.mjs` and `tests/order-flow.test.mjs`, keep the structural tests and the structural assertions named below, and leave every other line of the two files unchanged.

## Acceptance

- [ ] `tests/delegated.test.mjs` keeps exactly one test, as listed below; proof: `node --test tests/delegated.test.mjs` passes with 1 test.
- [ ] `tests/order-flow.test.mjs` keeps exactly three tests, as listed below; proof: `node --test tests/order-flow.test.mjs` passes with 3 tests.
- [ ] Every removed test is named in `## Notes`, and every kept test that lost an assertion names the removed line; proof: the notes.

## What to do

### tests/delegated.test.mjs (15 tests before)

Keep one test. Remove the other 14 tests.

1. Keep `the interview skill says near the top that the interview is optional and keeps its attribution` (line 122). Keep only its attribution assertion (line 125, `Adapted from mattpocock/skills (MIT).`). Remove its lines 123 and 124. Rename it to `the interview skill keeps its attribution line`.
2. Remove every other test in the file.
3. Remove each helper or constant that no kept test uses any more. Check each one by searching the file for its name.

### tests/order-flow.test.mjs (11 tests before)

Keep three tests. Remove the other eight tests.

1. Keep `the README explains giving an order and resuming` (line 51). Keep only its line 53 (`assert.match(readme, /### Giving an order/);`). Remove the other assertions in that test. Rename it to `the README has a heading for giving an order`.
2. Keep `the README explains the report and its proof labels` (line 65). Keep only its line 67 (`assert.match(readme, /### Reading the result/);`). Remove the other assertions in that test. Rename it to `the README has a heading for reading the result`.
3. Keep `the README layout and skills table cover the new files and every shipped skill` (line 82) as it is.
4. Remove the other eight tests: `starting a roadmap item writes nothing, runs no interview and recommends a command` (line 12), `the roadmap next mode names a set-aside row with loom-autopilot and keeps its phrases` (line 23), `the roadmap description no longer says that starting an item runs the interview` (line 32), `the README describes the optional interview and both ways to start` (line 38), `the roadmap skill does not mention reports_since` (line 47), `the README stop list says what an interview-less run decides` (line 76), `the README says a closed work item keeps its spec and its report` (line 89) and `the roadmap next mode reads the set-aside note of the found row before the stage commands` (line 93).
5. Remove each helper or constant that no kept test uses any more. Check each one by searching the file for its name.

## Constraints

- Change only the two files in `owns` and this task file. Do not touch any other test file, any skill file, `README.md` or `docs/`.
- Change no assertion that is kept, except as this task says.
- Do not commit. Do not change `status` or the acceptance ticks of this task file; the lead does that.
- Run one test file at a time while you work. Send every test run's output to a file under the scratchpad directory and read the totals (`ℹ tests`, `ℹ pass`, `ℹ fail`) from that file.
- Run each of the two files once at the end, in the foreground, with a 600000 ms timeout.

## Notes

Record here, under this heading, what each run showed. Then list each removed test by its exact name, each kept test by its new name, and the assertion lines removed from the two partly kept tests.
