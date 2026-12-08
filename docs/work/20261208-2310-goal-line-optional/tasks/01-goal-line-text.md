---
id: 01
status: done
blocked_by: []
owns: [skills/loom-autopilot/SKILL.md, skills/loom-autopilot/references/long-runs.md]
---

# Mark the goal line of the autopilot as optional

## Goal

The start section of the autopilot says that the goal line is optional and that a stopped run resumes when the same
command runs again. The keep-going line of the Claude Code harness in the reference says the same.

## Acceptance

- [x] Section 0 of the autopilot skill begins its paragraph with: `Before the first row starts, print this goal line.
  It is optional: type it as `/goal` when the harness keeps` and continues in the same paragraph with: the words
  `a run going with a goal judge`, the words `The run does not need it`, and the words `resumes when the same
  command runs again, from the files (section 9)`. The goal line itself and the N rule stay unchanged.
- [x] The keep-going line of the Claude Code block in `references/long-runs.md` begins with `Keep going: optional.`
  and still names the goal line of section 0.
- [x] Nothing else in the two files changes.

## Notes

Text only. The lead writes this task. Keep the wording of the surrounding lines, and wrap the new lines at about 110
columns.
