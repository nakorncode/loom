---
work_item: 20261203-0916-rename-sync-roadmap
created: 2026-12-03T09:16:02+07:00
---

# Interview: pre-release fixes, the interview rename, skill syncing and a roadmap skill

Request, translated from Thai: survey the repository again, review it further and fix what is
recommended; rename `loom-shape` to `loom-interview` and update every document; explain how the
`loom-*` skills are synced into `.agents` and `.claude` for direct use in this repository (for
example by symlink); check what else is left to do; and design a new roadmap skill. The roadmap
should hold many intended items, allow appending or inserting plans, show in one easy place what is
done and what has not started, and feed each item in turn through an interview and then
spec-and-do.

## Facts

| Fact | State | Source |
|---|---|---|
| `skills/` holds the source; `.agents/skills` and `.claude/skills` are real directories with copies, not links | verified | `ls -la .agents/skills .claude/skills`; `skills-lock.json` records `installMode: copy`, `source: "."` |
| A test fails when an installed copy or the installed validator differs from the source | verified | `tests/skills.test.mjs:115-121` |
| The validator refuses a locked skill copy whose hash differs from the lock file | verified | `.loom/validate.mjs`, `checkSkillCopies` |
| Rerunning setup installs only missing skills and does not update changed ones | verified | `skills/loom-init/scripts/init.mjs`, `installSkills` |
| No tracked file gives a command that refreshes the copies from `skills/` after a source edit | verified | `git grep -nE 'skills(@1\.10\.0)? (add\|update) \.'` finds nothing |
| Git in this clone has `core.symlinks=false` | verified | `git config core.symlinks` |
| Creating symlinks on Windows needs Developer Mode or elevation, and a clone without symlink support gets plain files | unverified | a trial clone on Windows would settle it |
| The name `loom-shape` appears in 26 tracked files, including closed work items and decision records | verified | `git grep -c loom-shape` |
| The decision record listing the eight skill names is in force | verified | `docs/decisions/20261203-0844-eight-prefixed-skills.md` |
| The repository has no git remote, so a rename costs no external user anything yet | verified | `git remote -v` prints nothing; whether the GitHub repository exists was not checked |
| The validator knows only work items, decisions, research and handoff records | verified | `.loom/validate.mjs`; a roadmap file needs validator support or an allowlist line |
| Task 06 of the build work item is blocked only on a run in a second harness | verified | `docs/work/20261203-0801-build-loom/tasks/06-dogfood.md` |
| Tests passed 66 of 66 and the document check passed before this interview | verified | `node --test tests/*.test.mjs`; `node .loom/validate.mjs check` |
| A rerun of setup re-adds every locked skill that lacks a copy in one harness folder, overwriting local edits, while its note says earlier skills were not updated | verified | `skills/loom-init/scripts/init.mjs`, `installSkills`; reproduced by the reviewer with a fake `npx` |
| An `AGENTS.md` that lost its end marker has user text deleted by the second later run | verified | `init.mjs`, `BLOCK`; reproduced by the reviewer |
| Setup sets `core.hooksPath` while checking only for an existing `pre-commit`, which disables other hooks | verified | `init.mjs`, `writeHook`; reproduced by the reviewer with `pre-push` |
| On Windows, setup can run an `npx.cmd` planted in the target repository | verified | reproduced by the reviewer with `NoDefaultCurrentDirectoryInExePath` unset; code at `init.mjs`, `installSkills` |
| The `index` command overwrites a hand-written decision index | verified | `skills/loom-init/assets/validate.mjs`, `main`; reproduced by the reviewer |
| Setup ends in failure on a repository with a locked third-party skill lacking a Claude Code copy | verified | reproduced by the reviewer |
| A skill present only under `.claude/skills` passes the check | verified | `validate.mjs`, `checkSkillCopies`; reproduced by the reviewer |
| Overlapping glob ownership such as `src/*.js` and `src/a.js` is not detected | verified | `validate.mjs`, `overlaps`; reproduced by the reviewer |
| `equip.mjs check` prints success when run from a subdirectory | verified | reproduced by the reviewer |
| `equip.mjs inspect` can show no frontmatter for a file starting with a byte order mark | unverified | read from code by the reviewer; a trial file would settle it |
| `loom-do` gives no way to resume its own `claimed` task | verified | `skills/loom-do/SKILL.md`, section 2 |
| The seeded glossary defines "frontier" differently from the interview skill | verified | `skills/loom-init/templates/glossary.md`; `skills/loom-shape/SKILL.md` |
| Several acceptance items have no automated test, among them flagging changes to the validator and workflow | unverified | reviewer reading of `tests/`; checking each test file would settle it |
| During the review, one real `npx` run tried to clone the GitHub repository and failed with an authentication error; nothing was installed, and the npm cache may have been touched | unverified | reported by the reviewer, who redirected the home folders to a temporary one |
| The interview skill ends with a lettered choice where `go` means the first, and a letter starts the next skill at once | verified | `skills/loom-shape/SKILL.md:76-85`; `tests/skills.test.mjs:42-48` |
| Other skills end by naming one next step; only `loom-spec` is told to give an exact command | verified | `git grep -n 'next step' -- skills`; `skills/loom-spec/SKILL.md`, section 5 |
| The decision record in force says asking for the next step is the approval, and no skill waits for an exact word | verified | `docs/decisions/20261203-0845-asking-for-the-next-step-is-the-approval.md` |
| `loom-do` as a name appears in 33 tracked files and `spec-and-do` in 26, closed records included | verified | `git grep -lE` over the tracked files |

## Rounds

### Round 1

**Q1. Ship the rename and fixes first, publish, then build the roadmap?**
A: work item 1 holds the rename, syncing, review fixes and cleanup; then publish; the roadmap is a
second work item. B: do everything including the roadmap, then publish. C: publish first.
Recommended: A.

**Q2. Rename in living files only and keep history as written?**
A: update skills, installed copies, tests, README, AGENTS.md and the active build spec; add a
decision record superseding the one listing eight names; leave closed records unchanged. B: replace
the name everywhere, history included. Recommended: A.

**Q3. Keep real copies and add one sync command?**
A: keep copies and add one repository-only script that refreshes both folders and the lock from
`skills/`. B: symlinks from `.agents/skills` and `.claude/skills` to `skills/`. C: keep as is and
document the command. Recommended: A.

**Q4. One roadmap file whose status is derived from work items?**
A: one `docs/ROADMAP.md`; people and the skill edit items and order, a validator command fills each
status from the linked work item. B: one hand-maintained checklist. C: one file per roadmap item plus
a generated index. Recommended: A.

**Q5. Move the second-harness run into the roadmap and close the build work item after publishing?**
A: drop task 06 with a note, carry the run as a roadmap or later item, review and close the build
work item after publishing. B: keep it active until a second harness has run. Recommended: A.

**Q6. Fix all twelve review findings, with regression tests, before publishing?** (added when the
review finished)
A: fix all twelve in the first work item, a test for each code fix. B: fix findings 1 to 7 and put
the rest on the roadmap. C: fix findings 1 to 4 only. Recommended: A.

Answers, translated from Thai: Q1=B, "do it all in one go". Q2=A. Q3=A. Q4=A. Q5: "close the
trials of other harnesses; we may not do them ourselves for now because there is no chance to use
them yet, and may come back later; only Claude is paid for monthly, so trying the others is not
convenient." Q6=A.

### Round 2

**Q7. Add a ninth skill, `loom-roadmap`, that owns the roadmap file?**
A: yes; it adds, inserts, reorders and drops items and starts the next one. B: no new skill; fold
this into `loom-interview` and `loom-spec`. Recommended: A.

**Q8. Group items under free phase headings, each a table with stable item ids?**
A: free phase headings, one table per phase, order is row order, ids never reused or renumbered.
B: three fixed headings Now, Next and Later. C: one flat table. Recommended: A.

**Q9. Name the work item in the roadmap row and let a command write the status?**
A: a Work column holds the work item id, or `dropped` or `deferred` for an item with none; a
validator command writes the Status column and the check refuses a stale one. B: each spec names its
roadmap item and the whole table is generated. Recommended: A.

**Q10. Start one item at a time, from roadmap to interview to spec-and-do?**
A: the skill picks or takes a named item, creates its work item, runs the interview, and the usual
choice at the end of the interview starts spec-and-do; it does not continue to the next item by
itself. B: it keeps going through items until stopped. Recommended: A.

**Q11. Allow short notes per item below the tables?**
A: one row per item only; detail goes to the interview. B: one row per item plus an optional short
note section keyed by item id. Recommended: B.

**Q12. Seed this repository's roadmap, with the other-harness trials as a deferred item?**
A: yes, create the roadmap here with the publish step and a deferred item for the harness trials.
B: ship the skill and create no roadmap here yet. Recommended: A.

Answers: Q7=A. Q8=A. Q9=A. Q10=A. Q11=B. Q12=A.

### Round 3

Opened after the summary, in the user's words translated from Thai: "Adjust this too before going:
for the interview skill (formerly loom-shape) and loom-spec, once things like this are finished and
planned, no more of that `go` command. Recommend what to do next instead, such as invoking the
skill that continues, including recommending loom-spec-and-do. And while at it, the name loom-do is
odd; would loom-implement be better? I would like a bit more interview."

**Q13. End with recommended commands, with no letters and no `go`?**
A: the summary ends with the recommended command for this work item and the alternatives as
commands; the skill starts nothing by itself. B: show the commands and still start on a short reply.
Recommended: A.

**Q14. Give every skill the same ending?**
A: every skill ends with one recommended command first and at most two alternatives, written for
the harness in use. B: change only the interview skill and `loom-spec`. Recommended: A.

**Q15. Rename `loom-do` to `loom-implement`, and `loom-spec-and-do` to `loom-spec-and-implement`?**
A: rename both. B: rename `loom-do` only. C: keep both names. Recommended: A.

Answers: Q13=A, in the user's words translated from Thai: "having users type an explicit, short
skill call is better than a bare go; I worry the harness would not invoke the skill." Q14=A.
Q15=A.

## Decisions

| # | Question | Chosen | Round |
|---|---|---|---|
| D1 | Order of the work and publishing | B: do everything including the roadmap, then publish | 1 |
| D2 | Scope of the rename | A: living files and a new decision record; closed records unchanged | 1 |
| D3 | Syncing skill copies | A: keep copies and add one repository-only sync script | 1 |
| D4 | Roadmap file and status | A: one `docs/ROADMAP.md`, status filled from the linked work item | 1 |
| D5 | Trials in other harnesses | Closed for now in the user's words; may be revisited later. As recommended with Q5: drop task 06 and close the build work item after publishing, ticking no unproven item | 1 |
| D6 | Scope of the review fixes | A: all twelve, with a test for each code fix | 1 |
| D7 | Owner of the roadmap file | A: a ninth skill, `loom-roadmap`, that adds, inserts, reorders and drops items and starts the next one | 2 |
| D8 | Grouping of roadmap items | A: free phase headings, one table per phase, order is row order, ids never reused or renumbered | 2 |
| D9 | Link between roadmap and work items | A: a Work column holds the work item id, or `none`, `deferred` or `dropped`; a validator command writes the Status column and the check refuses a stale one | 2 |
| D10 | Flow from an item | A: pick the next or a named item, create its work item, interview, then the usual choice at the end of the interview; no automatic move to the next item | 2 |
| D11 | Notes per item | B: one row per item, plus an optional short note section keyed by item id | 2 |
| D12 | Roadmap of this repository | A: create it here with this work, publishing, and the other-harness trials as a deferred item | 2 |
| D13 | How the interview and spec end | A: recommend explicit commands; no lettered choice and no `go`; the skill starts nothing by itself. This replaces the "usual choice" wording in D10: the interview ends by recommending the command | 3 |
| D14 | Which skills end this way | A: every skill ends with one recommended command and at most two alternatives, written for the harness in use | 3 |
| D15 | Names of the working skills | A: `loom-do` becomes `loom-implement` and `loom-spec-and-do` becomes `loom-spec-and-implement`, with the scope of D2 | 3 |
