# Roadmap

Optional notes on what may come next. Status follows each row's Work and is written by hand.

Highest id used: R39

## Alpha to release

| ID | Item | Work | Status |
|---|---|---|---|
| R35 | Try loom from a local clone on real work and fix what gets in the way | none | not started |
| R36 | Cut a first beta | none | not started |
| R37 | Release the first stable version | none | not started |

## Later

| ID | Item | Work | Status |
|---|---|---|---|
| R38 | Report which repositories are behind with a read-only script in loom | none | not started |

## Orders

| ID | Item | Work | Status |
|---|---|---|---|
| R39 | Build the loom-retro skill from the retro handoff | none | not started |

## Notes

### R39

Set aside: branch `loom/20261208-1953-loom-retro-skill` holds tasks 01 to 03 done; task 04 needs the owner's yes to change the loom block of AGENTS.md (a routing row and a higher block number), which autopilot may not change. The full suite fails only on the managed-block check until then.

### R38

Start when several repositories use loom. The script stays in loom, is installed nowhere and changes no
repository; updating one is still a `loom-init` run when work starts there.

### R35

Write down each problem as it is met, in this file or in a work item. Count a work item only when it was
real work, not a rehearsal.

Met and fixed on 2026-12-07, running `loom-init` again in capslang: it asked both questions again,
reused the first setup's commit subject and welcome, and advised removing the linked personal skills.
Watch the next rerun to see that the fix holds.

### R36

Start when all of these hold:

- five real work items closed with loom, in at least two repositories;
- two weeks in a row with no change to a document format or a skill name;
- setup run from nothing in an empty repository and in an existing one;
- no known fault that loses or overwrites files.

A beta means releasing again, so it needs a new decision that replaces
`20261207-1540-local-alpha-without-releases`.

### R37

Start when all of these hold:

- a month of the beta with no breaking change;
- at least one run with a model in a second harness, or the README says that only Claude Code is
  supported;
- one person other than the owner set loom up from the README alone.

`1.0.0`, `1.1.0` and `2.0.0` were used on npm and cannot be published there again: choose another number
or another package name.
