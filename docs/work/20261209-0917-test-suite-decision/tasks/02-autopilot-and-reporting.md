---
id: 02
status: open
blocked_by: []
owns: [tests/autopilot.test.mjs, tests/reporting.test.mjs]
---

# Remove the wording tests of autopilot and reporting

## Goal

Remove the tests that pin the wording of skills in `tests/autopilot.test.mjs` and `tests/reporting.test.mjs`, keep the structural tests and the structural assertions named below, and leave every other line of the two files unchanged.

## Acceptance

- [ ] `tests/autopilot.test.mjs` keeps exactly two tests, both as listed below; proof: `node --test tests/autopilot.test.mjs` passes with 2 tests.
- [ ] `tests/reporting.test.mjs` keeps exactly five tests, as listed below; proof: `node --test tests/reporting.test.mjs` passes with 5 tests.
- [ ] Every removed test is named in `## Notes`, and every kept test that lost an assertion names the removed line; proof: the notes.

## What to do

### tests/autopilot.test.mjs (40 tests before)

Keep two tests. Remove the other 38 tests.

1. Keep `the description says what the run takes and when to use it, under the frontmatter limits` (line 35). Remove its line 37 (`assert.match(description, /Use when/);`). Keep lines 38 and 39. Rename it to `the description of the skill fits the frontmatter limits`.
2. Keep `the reference covers the four harnesses with permission, bound and resume` (line 242). Keep only the heading assertion, which is the `assert.ok(block.includes(...))` line, and the lines that find each block it checks. Remove the `Keep going:`, `Permission:` and `Bound:` assertions and any assertion after them in that test. Rename it to `the reference has a heading for each of the four harnesses`.
3. Remove every other test in the file.
4. Remove each top-level constant, helper or import that no kept test uses any more. Check each one by searching the file for its name.

### tests/reporting.test.mjs (24 tests before)

Keep five tests. Remove the other 19 tests.

1. Keep `the report template has the fixed level-two headings in order, and no other` (line 58) as it is.
2. Keep `the report template has the frontmatter, a title and one Checked line per acceptance item` (line 62). Keep lines 63 and 64. Remove line 65 (the `- <acceptance item...>` assertion). Rename it to `the report template has the frontmatter keys and a title`.
3. Keep `the review template has the proof table between Checked and Findings` (line 68) as it is.
4. Keep `the report template uses no HTML comment` (line 156) as it is.
5. Keep `the smell baseline lists twelve smells and a smell finding is minor` (line 168). Keep lines 169, 170 and 172. Remove line 171 (`a finding about one is \`minor\``). Rename it to `the smell baseline lists twelve smells and the review refers to it`.
6. Remove every other test in the file.
7. Remove each helper or constant that no kept test uses any more. `headings`, `SECTIONS`, `reportTemplate`, `reviewTemplate`, `review`, `rawTemplate` and `PROOF_HEADER` may still be needed; check each by searching the file.

## Constraints

- Change only the two files in `owns` and this task file. Do not touch any other test file, any skill file or `docs/`.
- Change no assertion that is kept, except as this task says.
- Do not commit. Do not change `status` or the acceptance ticks of this task file; the lead does that.
- Run one test file at a time while you work. Send every test run's output to a file under the scratchpad directory and read the totals (`ℹ tests`, `ℹ pass`, `ℹ fail`) from that file.
- Run each of the two files once at the end, in the foreground, with a 600000 ms timeout.

## Notes

Record here, under this heading, what each run showed. Then list each removed test by its exact name, each kept test by its new name, and the assertion lines removed from the two partly kept tests.
