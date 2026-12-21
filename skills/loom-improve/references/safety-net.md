# Safety net

Restructuring is safe only when a change of behavior would be noticed.

Adapted from samber/cc-skills-golang (MIT).
Adapted from wondelai/skills (MIT).
Adapted from mattpocock/skills (MIT).
Adapted from addyosmani/agent-skills (MIT).

## Judge the lines to be edited, not the project

A project-wide coverage figure says nothing about the lines a task edits. Run the covering tests with line
coverage when the project can; otherwise read the tests and trace which ones reach the lines.

| The edited lines | Before editing |
|---|---|
| covered, branches included | go on |
| partly covered | add tests for the missing branches, run them, confirm they reach the lines |
| not covered | write characterization tests |
| cannot be tested | only tool-made renames; report the rest |

A test that imports a module without reaching the edited branch protects nothing. A file with no test at all
can be missing from a coverage report entirely; check that it is listed.

Before writing tests for code that looks untested, check that anything reaches it. Code that nothing can
reach is not tested: handle it as `simplify.md` says under dead code.

## Characterization tests

They record what the code does now, faults included.

1. Call the code through its public interface with real inputs, including empty, one, many, the largest
   allowed, one over it, and each error path.
2. Assert something, run it, and pin the value the code actually returns.
3. A value that looks wrong stays pinned and is noted as a bug. Callers may depend on it.
4. Commit these tests on their own before the first structural edit. With `changes` on uncommitted work,
   leave them uncommitted.

When a dependency blocks the test, add the smallest seam: pass the dependency in where it was created, with
the old construction as the default. This is the one edit allowed before the tests; keep it to that.

## What a useful test does

This is for tests written after the behavior is pinned. A characterization test takes its value from the run.

- Goes through the same interface callers use, and survives a change of the inside.
- Takes its expected value from somewhere other than the code under test: a known literal or a worked case.
- Replaces only what lies outside the project's control: network, clock, randomness, third-party services.
  A real local stand-in for a database or file system is better than a mock.

## Would the tests notice

Where a wrong change would cost much, copy the file to a temporary place outside the project (beside the file, and removed afterwards, when
nothing outside may be written), break one
condition on purpose in the lines to be edited, run the tests, and copy the file back. Do not restore it with
`git checkout` or `git restore`, which also throw away uncommitted work. A test run that stays green names a
missing case. Before going on, confirm that the file and the copy are the same: `git diff --no-index <copy>
<file>` prints nothing.

## Tests after deepening

When small modules are merged into one, write tests at the new interface and delete the tests of the old
inner parts. Do this in the same task, and only after the new tests pass.
