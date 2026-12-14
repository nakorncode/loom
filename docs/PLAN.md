# Plan

What may come next. A row here is no promise.

Highest id used: R51

## Alpha to release

| ID | Item | Status | Work |
|---|---|---|---|
| R35 | Try loom on real work and fix what gets in the way | todo | - |
| R50 | Move the owner's own projects to the one-owner layout | todo | - |
| R51 | Try the new setup from an empty folder, up to a pushed private repository | todo | - |
| R36 | Cut a first beta | later | - |
| R37 | Release the first stable version | later | - |

## Not doing

| ID | Item | Status | Work |
|---|---|---|---|
| R38 | Report which repositories are behind with a read-only script in loom | dropped | - |

## Notes

### R35

Write down each problem as it is met, in this file or in a work item. Count a work item only when it was
real work, not a rehearsal.

### R36

Start when all of these hold:

- five real work items closed with loom, in at least two projects;
- two weeks in a row with no change to a document format or a skill name;
- setup run from nothing in an empty folder and in an existing one.

A beta means releasing again, so it needs a new decision that replaces
`20261211-0731-changelog-from-commits`.

### R37

Start when all of these hold:

- a month of the beta with no breaking change;
- at least one run with a model in a second harness, or the README says that only Claude Code is
  supported;
- one person other than the owner set loom up from the README alone.

`1.0.0`, `1.1.0` and `2.0.0` were used on npm and cannot be published there again: choose another number
or another package name.

### R38

Dropped: skills are installed once per person, so no project holds a copy that can fall behind.

### R50

The projects set up by the earlier layout hold skill copies, `VISION.md`, `ROADMAP.md` and open choices
spread over `questions.md` files. Move each in its own session: run `loom-init` there, then move the
documents and collect the open choices into `docs/PROPOSED.md`.
