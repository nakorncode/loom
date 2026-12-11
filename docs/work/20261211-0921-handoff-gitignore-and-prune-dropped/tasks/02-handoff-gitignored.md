---
id: 02
status: open
blocked_by: [01]
owns: [skills/loom-handoff/SKILL.md]
---

# Keep handoff records temporary and gitignored

## Goal

`loom-handoff` still writes its record to `docs/handoff/` in the repository it runs in. Before it
writes, it makes sure `.gitignore` lists `docs/handoff/`, and it no longer asks whether to commit. The
record is deleted once the next session has picked it up and the Recheck holds.

## Acceptance

- [ ] Step 1 writes to `docs/handoff/<YYYYMMDD-HHmm-slug>.md` and, before writing, ensures `.gitignore` lists `docs/handoff/`. When it adds the line, the reply to the user names the change.
- [ ] Step 4 says the record is temporary and is not committed.
- [ ] Step 6 no longer asks whether to commit. It gives the user the file path to pass to the next session.
- [ ] "Picking a record up" deletes the record once the Recheck holds, or once the owner agrees to the state as it is. A record that differs stays, and the reply says so.
- [ ] Steps 2, 3, 5 and the Next step section keep their meaning.

## Notes

Text task: the lead writes it, per AGENTS.md. The `.gitignore` line is written by the skill in the
repository it runs in; the skill does not commit it, and the owner commits it with later work.
The check is the suite run in task 05, after the sync.
