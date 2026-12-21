# Simplify

Adapted from addyosmani/agent-skills (MIT).
Adapted from wondelai/skills (MIT).

Before removing anything, learn why it is there: who calls it, what edge it handles, what the history says.

## Signals to read, not limits

More than two or three levels of nesting; four or more arguments, or a true or false argument that picks a
behavior; a function doing several jobs, often marked by comments between blocks; a file that several
unrelated changes keep touching; new special cases added to a shared path.

## Moves

- Ask first whether a different model of the state makes the branches disappear.
- Handle the edge cases first and return, leaving the main path flat, where the project's style allows more
  than one exit.
- Name a compound condition.
- Group arguments that always travel together into one type.
- Extract when the name says something the body does not. Inline when it does not.
- Replace a repeated type check with a table or with a type per case; a single short switch may stay.
- A name says why a thing exists. One word for one concept across the project.
- A comment says why. Delete comments that repeat the code, and code that is commented out.
- Do not hide a failure behind a default. Catch what can be handled, keep the cause, and add what was being
  done. Follow the language's and the project's way with null, exceptions and results.
- Remove options, layers and hooks that nothing uses.

## Dead code

New work of the owner that nothing calls yet is not dead code.

Delete it once nothing can reach it: search for the name, then for the places a search misses, such as
reflection, names built from strings, routes, configuration and templates. An exported name that others
outside the repository may use is a public interface and needs the owner. Run the check after each batch, then
look again, since one removal can strand another.

## Stop

A result that is longer and harder to follow, or a test that had to change although behavior did not, means
undo.
