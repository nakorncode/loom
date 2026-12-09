---
id: 02
status: done
blocked_by: []
owns: [tests/autopilot.test.mjs, tests/reporting.test.mjs]
---

# Remove the wording tests of autopilot and reporting

## Goal

Remove the tests that pin the wording of skills in `tests/autopilot.test.mjs` and `tests/reporting.test.mjs`, keep the structural tests and the structural assertions named below, and leave every other line of the two files unchanged.

## Acceptance

- [x] `tests/autopilot.test.mjs` keeps exactly two tests, both as listed below; proof: `node --test tests/autopilot.test.mjs` passes with 2 tests.
- [x] `tests/reporting.test.mjs` keeps exactly five tests, as listed below; proof: `node --test tests/reporting.test.mjs` passes with 5 tests.
- [x] Every removed test is named in `## Notes`, and every kept test that lost an assertion names the removed line; proof: the notes.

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

Runs (final, foreground, 600000 ms timeout):
- `node --test tests/autopilot.test.mjs`: tests 2, pass 2, fail 0
- `node --test tests/reporting.test.mjs`: tests 5, pass 5, fail 0

All line numbers and test names in the task matched the files as they were.

Kept tests, with their new names:
- `the description of the skill fits the frontmatter limits` (was `the description says what the run takes and when to use it, under the frontmatter limits`). Removed line: `assert.match(description, /Use when/);`.
- `the reference has a heading for each of the four harnesses` (was `the reference covers the four harnesses with permission, bound and resume`). Removed: the `Keep going:`, `Permission:`, `Bound:`, `Resume:` and `untried` assertions.
- `the report template has the fixed level-two headings in order, and no other` (unchanged name).
- `the report template has the frontmatter keys and a title` (was `the report template has the frontmatter, a title and one Checked line per acceptance item`). Removed line: `assert.match(reportTemplate, /^- <acceptance item, as written in the spec>: <ran, read or person>, /m);`.
- `the review template has the proof table between Checked and Findings` (unchanged name).
- `the report template uses no HTML comment` (unchanged name).
- `the smell baseline lists twelve smells and the review refers to it` (was `the smell baseline lists twelve smells and a smell finding is minor`). Removed line: `assert.match(smells, /a finding about one is \`minor\`/);`.

Removed tests in `tests/autopilot.test.mjs` (38):
- `the word full selects full mode and is not part of the order`
- `arguments that are all row ids or work item ids are ids, anything else is one order`
- `with no arguments the run lists the rows, recommends and waits, and never picks rows`
- `an order gets a row under Orders, and the roadmap is created from the template when missing`
- `preflight requires the main checkout on the default branch and refuses deferred and dropped rows`
- `a row with Work none continues a set-aside or branch-given work item, and done work is skipped`
- `a work item with an interview and no spec is run by writing the spec from the interview`
- `one order runs under any finish mode, and several ids need commit-branch-merge`
- `the preflight states the consent rule and the consent line`
- `no sentence still makes commit-branch-merge the value for every run`
- `a run never pushes: each mode prints the command for the owner and stops short of a push`
- `under do-nothing the work stays uncommitted on the work branch, and the report names the command left to the owner`
- `the per item overrides keep the no-interview, no-undecided and 75 percent rules`
- `the questions section points to the questions.md section of loom-implement`
- `a size rule for the spec follows loom-spec rather than copying it`
- `the goal line is optional, and a stopped run resumes by running the same command again`
- `the goal line is bounded by 40 turns for each row and points to the reference for other harnesses`
- `the status line keeps its shape and blocked covers set-aside and dependent rows`
- `a closed item counts as done and is not closed again under a finish mode that does not merge`
- `a passing verdict is enough to close, and closing sets the spec done`
- `a second run resumes a task the interrupted run left claimed`
- `stops no longer include a blocked task or a change outside owned paths`
- `section 8 sets aside a task that needs the loom block without consent`
- `a blocked item is set aside on its branch and recorded in the roadmap, not a stop`
- `the set-aside step commits the roadmap alone`
- `rows that depend on a set-aside row are not run, and doubt counts as dependence`
- `a row that waits for a set-aside row does not block that row when it is continued`
- `running again continues each row from its stage, skips done rows and finds unmerged work`
- `a continued item gets its blocked task open again, and a continued branch is rebased and reviewed again`
- `a second run rebases only a clean working tree, keeps its partial work and keeps one set-aside line`
- `removing a set-aside line on a continued branch commits it before the review`
- `the report points to each item report and to the set-aside and skipped rows`
- `the report claims no report.md for a set-aside item and points to its blocked task`
- `the next step keeps the existing recommendation rule`
- `the reference says at the top that no point was tried and marks each point`
- `the reference says the Codex workspace sandbox keeps .git read-only and blocks unattended commits`
- `the reference never recommends skipping every permission check outside a container or VM`
- `the reference names no research record path and the skill points to it`

Removed tests in `tests/reporting.test.mjs` (19):
- `the review gives every acceptance item one of the labels ran, read and person`
- `the review never labels an unrun item ran`
- `a person item stays unticked, is not reported as proven and does not block the verdict`
- `the review record writes the proof table with one row per acceptance item`
- `closing writes the report, the questions file and the close commit, in that order`
- `closing summarises the report in chat with its path`
- `the report template asks for plain words, how to try the work, labelled proof and every command the owner runs`
- `without an interview the work item stays delegated while it is implemented`
- `without an interview a less sure choice is recorded as proposed and the run goes on`
- `a questions file with the proposed rows and their Commits line is written at close`
- `the questions file is one table with the columns Decision, Work and Status, and each row is open`
- `loom-review-proposed says that a noted choice is not reviewed there`
- `the review of proposed decisions says that loom-implement writes the questions file and that it still does not`
- `a revert that removes the spec also removes the questions file`
- `a revert stops at any conflict other than a text conflict between separate hunks`
- `a revert resolves a conflict between changes that do not overlap, such as neighbouring roadmap rows`
- `a revert removes questions.md before continuing when the revert removes the spec`
- `the summary lists the assistant and proposed decisions and may offer loom-review-proposed`
- `loom-review chooses a light or deep depth and records it, and loom-implement starts the readers`

Removed helpers and constants: in autopilot, `text`, `ref`, `section`, the section constants (`start`, `input`, `preflight`, `perItem`, `finish`, `questions`, `status`, `stops`, `setAside`, `again`, `report`) and `full`. In reporting, `at`, `implement` and `proposed`.

Kept helpers in reporting: `text`, `rawTemplate`, `review`, `reviewTemplate`, `reportTemplate`, `SECTIONS`, `PROOF_HEADER` and `headings`.

Not changed: the comment on line 7 of both files still says that skill text is read with whitespace collapsed. That is no longer true in `tests/autopilot.test.mjs`, and in `tests/reporting.test.mjs` it applies only to `review`. Left as it was because the task asked for every other line to stay unchanged.
