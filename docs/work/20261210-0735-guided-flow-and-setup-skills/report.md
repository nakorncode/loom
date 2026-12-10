---
work_item: 20261210-0735-guided-flow-and-setup-skills
created: 2026-12-10T07:45:00+07:00
---

# Report: loom shows where you are, what to run next, and how to start a new repository

## Result

A new repository can now record what it is for and which stack it uses, with `loom-setup-vision` and
`loom-setup-stack`. `loom-guide` shows the path you are on, the current step, the next command and where the
path ends. Every response in a loom repository is asked to end with a lettered menu of next actions, and the
README says which path fits which situation. None of this has been tried in a real run yet.

## Try it

1. Make an empty git repository, open it in Claude Code and run `/loom-init` from this clone.
2. Run `/loom-setup-vision`. It should post one round of questions and write `docs/VISION.md` after your answer.
3. Reply to the menu with `A`. `loom-setup-stack` should offer two or three options and wait for your choice.
4. Run `/loom-guide`. It should show the lines Path, Now, Next and Ends, then the menu.

## Checked

- The loom block, version 11, states the menu rule and the vision line, and this repository carries it: ran,
  the block in the instruction file differs from the template only in the finish mode.
- Every skill's ending asks for the lettered menu, and none asks for the old form: read.
- `loom-guide` prints Path, Now, Next and Ends, recommends the setup skills and changes nothing: read.
- `loom-setup-vision` and `loom-setup-stack` exist and follow D7 to D12: read.
- `loom-init` recommends `loom-setup-vision`, and both install commands name every other skill, with a test:
  ran for the install commands, read for the recommendation.
- The README shows the four paths and lists both new skills: read.
- `node --test tests/*.test.mjs` passes after the copies are synced: ran, 84 passed and 0 failed.
- A person runs the setup path once in an empty repository: person, follow Try it.

## Unsure choices

None.

## Undo

Revert the commits of this work item, from `docs: spec 20261210-0735-guided-flow-and-setup-skills` to
`docs: close 20261210-0735-guided-flow-and-setup-skills`. A repository that already ran the new `loom-init`
keeps block version 11, and an older `loom-init` refuses to change it.

## Needs you

- Run the setup path once, as under Try it, and reply with a menu letter at least once.
- Push when ready: `git push origin main`.
- Update your own `loom-init` and run it again in each repository that should get the new skills.

## Lessons

A rule that applies to every response also reaches sub-agents, so each skill that runs inside another has to
say when no menu follows. Adding a skill touches many registration points; the new install-command test now
catches one of them.
