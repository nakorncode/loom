---
id: 01
status: done
blocked_by: []
owns: [skills/loom-roadmap/SKILL.md, tests/skills.test.mjs]
verify: node --test --test-name-pattern=next.mode tests/skills.test.mjs
---

# Add the next mode to the roadmap skill

## Goal

`loom-roadmap` with no item named recommends the next item and its command, and changes nothing.
`loom-roadmap <id>` keeps starting an item as it does now.

## Acceptance

- [x] The skill has a section "## Next" that states the order of N2 and N3 and the stage commands of N4 from the spec.
- [x] "Start one" step 1 says an item is taken when it is named, and that without a name the Next section applies.
- [x] One test whose name contains "next mode" checks the phrases the section must contain, and passes.

## Notes

Edit `skills/loom-roadmap/SKILL.md`, the source. Do not edit the copies under `.agents` or `.claude`;
task 02 refreshes them.

Add this section between "## Show" and "## Start one":

```
## Next

Run with no item named. Recommend and change nothing: no folder, no row and no status is written.

1. Take the first row from the top whose Work is a work item that is open or active. A work item counts
   as open or active when its folder has no `spec.md` (interviewing), or its spec has `status: open` or
   `status: active`. Rows whose work item is done or dropped, and deferred or dropped rows, are skipped.
2. If one is found, name the row and the command for its stage: interviewing recommends
   `loom-interview <id>`; specified or in progress recommends `loom-implement <id>`.
3. Otherwise take the first row whose Work is `none`. Recommend starting it with `loom-roadmap <Rn>`,
   and say the user runs it.
4. Otherwise say that nothing is ready, list the rows whose Work is `deferred`, and offer to add a row.
   Ask before writing anything.
```

Add the test to `tests/skills.test.mjs` next to the test "the roadmap is optional, records rejected
plans and keeps ids from being reused". Its name must contain "next mode". It reads
`skills/loom-roadmap/SKILL.md` and asserts these phrases: `## Next`, `open or active`, `interviewing`,
`loom-interview <id>`, `loom-implement <id>`, `nothing is ready`, `Ask before writing anything`, and
`loom-roadmap <Rn>`.

## Evidence

```
$ node --test --test-name-pattern=next.mode tests/skills.test.mjs
✔ the roadmap next mode recommends without starting or changing anything (1.2675ms)
ℹ tests 1
ℹ pass 1
ℹ fail 0
exit 0
```
