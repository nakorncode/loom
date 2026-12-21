# Plan

What may come next. A row here is no promise. Earlier documents call these rows `R<n>`; the number is the
same.

Highest id used: P52

Status: ⬜ todo · ⏳ doing · ✅ done · 🔴 blocked · 💤 later · 🗑️ dropped

## Alpha to release

| ID | Status | Item | Work |
|---|---|---|---|
| P35 | ⬜ todo | Try loom on real work and fix what gets in the way | - |
| P50 | ⬜ todo | Move the owner's own projects to the one-owner layout | - |
| P51 | ⬜ todo | Try the new setup from an empty folder, up to a pushed private repository | - |
| P52 | ⏳ doing | Add `loom-improve`, which improves a codebase's structure and quality with little supervision | 20261221-1341-loom-improve |
| P36 | 💤 later | Cut a first beta | - |
| P37 | 💤 later | Release the first stable version | - |

## Not doing

| ID | Status | Item | Work |
|---|---|---|---|
| P38 | 🗑️ dropped | Report which repositories are behind with a read-only script in loom | - |

## Notes

### P35

Write down each problem as it is met, in this file or in a work item. Count a work item only when it was
real work, not a rehearsal.

### P36

Start when all of these hold:

- five real work items closed with loom, in at least two projects;
- two weeks in a row with no change to a document format or a skill name;
- setup run from nothing in an empty folder and in an existing one.

A beta means releasing again, so it needs a new decision that replaces
`20261211-0731-changelog-from-commits`.

### P37

Start when all of these hold:

- a month of the beta with no breaking change;
- at least one run with a model in a second harness, or the README says that only Claude Code is
  supported;
- one person other than the owner set loom up from the README alone.

`1.0.0`, `1.1.0` and `2.0.0` were used on npm and cannot be published there again: choose another number
or another package name.

### P38

Dropped: skills are installed once per person, so no project holds a copy that can fall behind.

### P50

The projects set up by the earlier layout hold skill copies, `VISION.md`, `ROADMAP.md` and open choices
spread over `questions.md` files. Move each in its own session: run `loom-init` there, then move the
documents and collect the open choices into `docs/CHOICES.md`.
