# Bugs

Adapted from mattpocock/skills (MIT).
Adapted from obra/superpowers (MIT).

## A failing command first

Before any theory, have one command that fails because of this bug and no other: a test, a script, a request.
Run it and show its output, with secrets replaced. It should give the same answer every time and take seconds.
For a failure that comes and goes, repeat it until it shows often enough to work with. With no way to make it
fail, say what was tried and what would help; do not guess a fix.

## Narrow and explain

1. Cut inputs, steps and configuration one at a time, keeping only what the failure needs.
2. Compare with code that works for a similar case.
3. Write three or more causes that could be true, each with what would be seen if it were. Test one at a time,
   changing one thing.
4. Follow a wrong value back to where it first goes wrong, and fix it there.

Mark added logging with one unique word; when done, search for that word and remove every added line.

## Fix

A test that fails without the fix, then the fix, then the first command again. Wait for the condition in a
test instead of sleeping for a fixed time.

A second fix that fails, or a fix that breaks something elsewhere, points at the design. Stop patching: record
it as a structural finding and triage it. The task itself is then blocked, as section 6 of
`../../loom-do/SKILL.md` says.
