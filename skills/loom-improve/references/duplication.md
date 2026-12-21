# Duplication

Adapted from kucherenko/jscpd (MIT).
Adapted from obra/superpowers-lab (MIT).

## Three kinds, in this order

1. **Exact copies.** Almost always real. Find them with the tool in `languages.md` or by searching for
   distinctive lines.
2. **Renamed or slightly edited copies.** Leads to read, not faults.
3. **Same intent, different code.** No text tool finds these. Look where they gather: utilities, validation,
   formatting of dates, strings, paths and errors, and shaping of responses. List the exported functions with
   one line of purpose each, group them by purpose, and compare only within a group.

## Merge or leave

Ask whether the copies would have to change together for the same reason. If yes, merge them, two copies or
ten. A third copy is a strong sign, not a condition.

Leave them when: they mean different things with the same shape; they are settings, data shapes, route tables
or test fixtures meant to look alike; they are generated; the shared piece could only get a vague name; or
merging them would need flags that switch behavior.

## How

| The copies differ in | Move |
|---|---|
| nothing | one function or module, in the place that owns the idea |
| values | a constant or a configuration entry |
| names and values | parameters |
| one step | the common body shared, the step passed in or left to the caller |
| a repeated switch on the same type | one table or one type that each case implements |

Reuse the existing helper before writing a new one. Before deleting the losers, check that the survivor covers
every case they handled, and that its tests say so. Update every caller, not only the ones reported.

Run the same search again afterwards. Report what was left apart and why.
