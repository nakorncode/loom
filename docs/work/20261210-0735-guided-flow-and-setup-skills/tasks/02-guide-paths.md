---
id: 02
status: done
blocked_by: []
owns: [skills/loom-guide/SKILL.md]
---

# The guide shows the path, the current step and where it ends

## Goal

`loom-guide` answers with the path the repository is on, not only one command.

## Acceptance

- [x] It reads, besides what it reads now, `docs/VISION.md`, a decision file whose name ends in `-stack.md`,
  whether the repository holds source code, and the `Finish mode:` line.
- [x] It names the four paths of spec D4 and prints the four lines below, then the menu.
- [x] Its table gains, after the rows for set-aside, open work and open questions: new repository without a
  vision, `loom-setup-vision`; new repository with a vision and no stack record, `loom-setup-stack`; vision
  present and no roadmap, `loom-roadmap`. New means no source code, only documents and loom files.
- [x] Ends reads: `do-nothing`, reviewed and left uncommitted on the work branch; `commit-branch`,
  committed on its branch for a person to merge; `commit-branch-merge`, merged and not pushed.
- [x] It still writes nothing and starts nothing, and `loom-retro` is never the recommended command.

## Notes

Keep the `## Choose` heading, which a test requires. Example output:

    Path: interview -> [implement] -> review-proposed
    Now:  work item has an interview and no spec
    Next: loom-implement 20261210-0900-login
    Ends: merged, not pushed

The current step is in brackets. Check: `node --test tests/skills.test.mjs`.

Ran node --test tests/skills.test.mjs: passed.
