---
id: 04
status: open
blocked_by: [3]
owns: [tests/lean-skills.test.mjs, tests/skills.test.mjs, tests/handoff.test.mjs]
---

# Remove the wording tests of lean-skills, handoff and skills

## Goal

Remove the tests that pin the wording of skills in `tests/lean-skills.test.mjs`, delete `tests/handoff.test.mjs` because every test in it pins wording, and remove the wording tests and assertions of `tests/skills.test.mjs`. Keep the structural tests and the structural assertions named below.

## Acceptance

- [ ] `tests/handoff.test.mjs` is deleted; proof: the file does not exist.
- [ ] `tests/lean-skills.test.mjs` keeps exactly four tests, as listed below; proof: `node --test tests/lean-skills.test.mjs` passes with 4 tests.
- [ ] `tests/skills.test.mjs` keeps exactly 37 tests, as listed below; proof: `node --test tests/skills.test.mjs` passes with 37 tests.
- [ ] Every removed test is named in `## Notes`, and every kept test that lost an assertion names the removed line; proof: the notes.

## What to do

### tests/handoff.test.mjs (6 tests before)

Delete the file. Every one of its six tests pins the wording of the handoff skill or its template: `the template frontmatter names the target repository, and asks for a name rather than a path`, `the Recheck placeholder of the template names the skill file path of a claim about a loom skill`, `the writing step sets target_repository to the folder name of the checkout, never a path`, `the writing step says that a claim about a loom skill names the path of its SKILL.md on a line of its own`, `the picking-up step compares target_repository with the checkout and stops before any Recheck line`, and `the picking-up step reads each loom skill file a claim names as it is now, and reports a claim the file no longer supports`. Delete the file with `Remove-Item` or `rm`; do not use `git rm`, which the lead runs at commit.

### tests/lean-skills.test.mjs (9 tests before)

Keep four tests. Remove the other five.

1. Keep `the report template ends with Lessons` (line 18) as it is.
2. Keep `the managed block describes the leaner records` (line 31). Keep only line 33 (`assert.match(block, /loom:start v:\d+/);`). Remove line 34. Rename it to `the managed block carries a version marker`.
3. Keep `a handoff has a Recheck section that the next session runs, and research may read in the background` (line 37). Keep only line 40 (`assert.match(text('skills/loom-handoff/templates/handoff.md'), /^## Recheck$/m);`). Remove lines 38, 39 and 41, and any constant those lines alone used. Rename it to `the handoff template has a Recheck section`.
4. Keep `the spec names its registration points before the tasks, and the template holds the section` (line 44). Keep only line 45 (`/^## Registration points$/m` in the spec template). Remove line 46. Rename it to `the spec template has a Registration points section`.
5. Remove `the report template asks for two lines of Lessons` (line 9), `loom-research and loom-handoff delete the older record they replace` (line 13), `no skill mentions reports_since, and no skill tells the agent to mark a record superseded` (line 23), `loom-prune-roadmap removes done and dropped rows, keeps ids and open ideas, and the router offers it` (line 49) and `the guide reads docs/decisions/ and names loom-retro as an alternative only then, never as the recommendation` (line 57).
6. Remove each constant that no kept test uses any more, such as `skills`.

### tests/skills.test.mjs (38 tests before)

Remove one test and change three. Keep the rest as it is: the 30 tests generated for each skill folder (`frontmatter and visibility` and `its own files resolve, and every template is used`), and `references to sibling skills resolve, and the managed block names every repository skill`, `listing the pack shows loom-init only`, `no shipped file is empty or holds NUL bytes` and `this repository carries the managed block of the template`.

1. Remove `the roadmap next mode recommends without starting or changing anything` (line 116).
2. Change `every skill ends by recommending commands, and none waits for a bare word` (line 40). Keep only the check that each skill has the section that ends it: keep the loop head (line 41), the `text` line (42), the `heading` line (43), and the `assert.ok(text.includes(heading), ...)` line (45). Keep the closing brace of the loop at line 51. Remove line 44 (the `ending` line), lines 46 to 50 (the assertions and the `if` line), and lines 52 to 54 (the two assertions after the loop and the glossary check). Rename it to `every skill has the section that ends it`. Keep `ENDINGS` (line 13) because line 43 uses it.
3. Change `skills need no search tool and hard-code no Thai text` (line 70). Remove line 73 (`assert.doesNotMatch(text, /\brg\b|ripgrep/, path);`). Keep line 74 (the Thai check). Rename it to `skills hard-code no Thai text`.
4. Change `the roadmap is optional, records rejected plans and keeps ids from being reused` (line 105). Keep only lines 111 to 113, the template checks. Remove lines 106 to 110 and the `text` constant, which only those lines use. Rename it to `the roadmap template has the Highest id line and the Not doing heading`.

## Constraints

- Change only the three files in `owns` and this task file. Do not touch any other test file, any skill file, `README.md` or `docs/`.
- Change no assertion that is kept, except as this task says.
- Do not commit. Do not change `status` or the acceptance ticks of this task file; the lead does that.
- Run one test file at a time while you work. Send every test run's output to a file under the scratchpad directory and read the totals (`ℹ tests`, `ℹ pass`, `ℹ fail`) from that file.
- Run `tests/lean-skills.test.mjs` and `tests/skills.test.mjs` once each at the end, in the foreground, with a 600000 ms timeout. The `skills.test.mjs` file runs `npx`, so it can take a while.

## Notes

Record here, under this heading, what each run showed. Then list each removed test by its exact name, each kept test by its new name, and the assertion lines removed from the partly kept tests.
