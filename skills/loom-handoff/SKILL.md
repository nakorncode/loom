---
name: loom-handoff
description: Save a handoff record so another session or person can continue the work. Use when the user wants to hand off, pause, wrap up a long session, move work to a fresh context, or pick a handoff record up.
license: MIT
---

# loom-handoff

The reader has only the project and this record. Talk in the primary language; the record is English.

Write and read records in the project folder, the one that is not a worktree, also from a session that works
in a worktree: a record inside a worktree is lost with it. Name the worktree and its branch in the State when
the work is in one.

Adapted from mattpocock/skills (MIT).

1. Before writing, make sure `.gitignore` at the root of the project lists `docs/handoff/`: create the file
   when it is missing, add the line when it is not there, and name the change in the reply. Then write
   `docs/handoff/<YYYYMMDD-HHmm-slug>.md` from `templates/handoff.md` beside this file, creating the folder
   when it is missing. Set its `target_repository` to the folder name of the project the next session works
   in, such as `garden`, never a path.
2. Link to work files, decisions and commits instead of retelling them. Record what exists nowhere else:
   where things stand, what was tried, what was checked and how, and the next action.
3. Fill `## Recheck` with the commands or reads that show the State still holds, one per line: the branch
   and its last commit, the check command, the file a claim rests on. A claim about what a loom skill does
   names the path of its `SKILL.md` on a line of its own. The reader runs them first.
4. Leave out secrets and personal data. The record is temporary and is never committed; `.gitignore` keeps
   it out.
5. Delete earlier `active` records for the same work, after copying what still holds into this one.
6. Give the owner the file path to pass to the next session.

## Picking a record up

Given the path of a record, read it and compare its `target_repository` with the folder name of this
project; when they differ, stop before any Recheck line runs and name the project the record is for.
Otherwise run its Recheck lines before anything else, reading each loom skill file a claim names as it is
now. Say what differs from the State, such as a moved branch, a missing commit, a failing check or a changed
skill. Start from the Next step only when nothing differs, or when the owner agrees to the state as it now
is; with no owner present, stop and report the differences. Once the work goes on, delete the record and say
so. When a difference stopped the pick-up, the record stays until the owner settles it.

## End

Say what to type in the next session: `loom-handoff` with the record's path.
