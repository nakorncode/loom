---
id: 20261203-2002-loom-init-fixes
status: done
created: 2026-12-04T14:42:00+07:00
kind: fix
---

# Make setup clearer, add Kiro and loom-review, and offer four finish modes

## Problem

A test of setup in a real project showed that its questions are hard to answer in one plain message,
that it offers only three harnesses, and that it writes agent profiles the owner did not ask for. Its
two finish labels do not say what happens, its last step leaves the result uncommitted, and a new user
gets no guidance on what to do next.

Finishing a work item has two modes. Neither suits a team that keeps a person on the merge while the
rest is automated, nor an automated project that wants conflicts resolved and the default branch
pushed. The review is a fixed part of loom-implement that an owner cannot run on its own.

## Decisions

| # | Decision | Why | Source |
|---|---|---|---|
| D1 | Setup shows its welcome message in chat only, after its commit. It recommends loom-interview and loom-roadmap, and the owner picks which one to start with | A new repository has no plans yet, and the message needs no file | interview 20261203-2002-loom-init-fixes, Q1 |
| D2 | Finish has four modes: `do-nothing`, `commit-branch` (the default), `commit-branch-merge` and `commit-branch-merge-push`. Each question label says what the mode does | The old labels did not tell a new user the two modes apart | interview Q2, with the owner's wording of the two merge modes |
| D3 | The saved values `branch` and `merge` convert once during setup, to `commit-branch` and `commit-branch-merge`. No alias stays in the code | One vocabulary for every repository | interview Q9 |
| D4 | The OpenCode advice file is removed. The Codex advice says that OpenCode reads the same folder | OpenCode reads the folder that Codex already installs to | interview Q3 |
| D5 | Kiro is a fourth harness. Its skills go to its own project folder through the skills CLI target for Kiro, and it reads the repository's instructions file | Kiro is the one researched harness that needs a new target and reads the instructions file | research 20261204-0653-harness-support-kiro; interview D16 |
| D6 | Cursor, Windsurf, Roo Code, Cline, Gemini CLI and GitHub Copilot are not added in this work item | A harness is added when a contributor uses it, and some of these facts are unverified | research 20261204-0653-harness-support-kiro |
| D7 | Setup asks for the CI provider first. Its only extra choice is the local commit hook | The owner asked for the CI question first, and no other extra remains | interview S2 and S3, and Q2 |
| D8 | Setup writes no agent profiles, and its option for them is removed. Profile files already in a repository stay. The optional mention of profiles in the merge procedure stays | The owner asked for the profile feature to go; existing delegation keeps working | interview Q5 |
| D9 | Setup commits only the paths it wrote, removed or installed, as `chore: set up loom`. With other changes already staged it commits nothing and says so. With nothing to change it makes no commit | Unrelated work stays out of the setup commit | interview Q4 |
| D10 | A new setup adds the worktree folder and the merge lock to the repository's ignore file | Both paths must stay out of the status output | work item 20261204-0659-worktree-isolation, D9 and its out-of-scope list |
| D11 | `do-nothing` leaves the finished code uncommitted in the work item's worktree. This is an accepted exception to one commit per task | The owner wants to look before any commit; the owner accepted the exception knowingly | interview Q6, the owner's words "the code is finished and left as it is" |
| D12 | `commit-branch-merge` resolves only non-overlapping text conflicts, then runs the validator and each task's verify command. Any other conflict or a failed check stops the run and asks | Easy conflicts are saved, and a wrong merge is less likely to pass both checks | interview Q7 |
| D13 | `commit-branch-merge-push` pushes the default branch after a clean merge without asking. It stops with the reason when there is no remote, a check fails or a conflict remains | The mode serves automated projects, and every stop condition still holds before the push | interview Q8 |
| D14 | loom-review is the review procedure of loom-implement's review step, and it runs alone when the owner asks | One review procedure, called from the place that needs it | interview Q10 |
| D15 | A direct loom-review run makes one pass with two headings, standards and spec. When loom-implement calls it, the review runs in a sub-agent | The owner's cost rule for a direct run; separate context for a run inside loom-implement | interview Q11 and its clarification |
| D16 | A loom-review run with a work item id writes that work item's review file. Without an id it prints the report in chat only | A work item keeps its record, and an ad-hoc review needs no file | interview Q12 and D14 |
| D17 | loom-review fixes every finding that falls within the spec, up to two fix rounds. Each fix is its own commit, logged in the review file. A change beyond the spec is written up as a proposal, not applied | The review ends with the problems fixed, and the round cap limits the damage | interview Q14 |
| D18 | loom-review keeps the attribution line, and its folder carries the MIT copyright and permission notice | The repository rules require the line, and the license requires the notice | interview Q13 |
| D19 | The worktree rules of the worktree work item apply to every finish mode that merges | Parallel runs stay safe, as that work item decided | work item 20261204-0659-worktree-isolation, D1 to D8 |
| D20 | The finish decision and the harness decision in force are superseded by two new decision records, and the old records stay | Every decision record is kept; the new records replace the old ones | the repository's decision rule, and the decision records named in Provenance |
| P1 | A saved finish value that loom-implement does not know stops the run and asks, and the message names loom-init as the way to convert old values. A missing file or key means `commit-branch` | A setup from before this change must not run under a guessed mode | reviewed by the user, 2026-12-05 |
| P2 | Inside a `do-nothing` run, the review file and the review fixes also stay uncommitted. The report names the worktree folder and the uncommitted paths | The mode commits nothing, and the owner needs the location | reviewed by the user, 2026-12-05 |
| P3 | In `commit-branch-merge`, when the default branch has moved, the work branch is rebased onto it inside its worktree, conflicts are resolved under D12, the checks run again, and the merge is a fast-forward. The review is not run again | A merge commit is forbidden, and a second review would double the cost of a conflict | reviewed by the user, 2026-12-05 |
| P4 | loom-review's verdict is `pass` when no blocking in-spec finding remains after its fix rounds. A remaining one becomes a task file and returns the run to task selection, as now | Keeps the existing review loop | reviewed by the user, 2026-12-05 |
| P5 | A direct review's base is the merge base with the default branch, unless the owner names another commit | A branch review needs exactly one base | reviewed by the user, 2026-12-05 |
| P6 | loom-autopilot requires the finish value `commit-branch-merge` and keeps a fast-forward-only merge. A conflict or a moved base is a hard stop there | Autopilot runs without a person, so it must not resolve conflicts | reviewed by the user, 2026-12-05 |
| P7 | This repository's saved finish value is changed by hand to `commit-branch-merge`, the same conversion setup makes, and its profiles key is dropped | The repository's own setup must use the new vocabulary | reviewed by the user, 2026-12-05 |
| P8 | loom-equip names the Kiro agent flag as a configured harness | Equip installs into the harnesses the repository configures | reviewed by the user, 2026-12-05 |
| P9 | Most setup tests use a stand-in package runner, and the cases run side by side; a few keep the real skills CLI | The test file ran for minutes, and the owner asked for the long waits to be fixed | reviewed by the user, 2026-12-05 |
| P10 | The model option and the saved `model` key are removed. This replaces the part of P7 that keeps this repository's other values, for that key only | The option only filled the removed profiles (D8) | reviewed by the user, 2026-12-05 |
| P11 | With other changes staged, setup stages nothing, not even the hook's executable bit; its note gives the command | An owner's staged set must not gain setup's file (D9) | reviewed by the user, 2026-12-05 |
| P12 | `commit-branch-merge-push` stops before merging when the local default branch holds commits the remote lacks | Pushing them would publish work that no review of this item saw; this adds one stop to D13 | reviewed by the user, 2026-12-05 |
| P13 | A review run called by loom-implement leaves the review record to loom-implement, which commits it with the status change. A later commit stops a merge only when it changes something outside the work item's folder and the roadmap | Two commits for one verdict made every passing run unsafe to merge | reviewed by the user, 2026-12-05 |
| P14 | Setup leaves ignored paths out of its commit and names them. An ignored skill folder that the validator requires still fails the check, and the note names it with the paths to commit | Ignoring a harness folder is common, and setup must still finish (D9) | reviewed by the user, 2026-12-05 |
| P15 | In `do-nothing`, loom-implement makes no task commit, and loom-review reads the uncommitted work of the worktree. The work item's documents are still committed when its branch is created | D11 leaves the finished code uncommitted, and the worktree needs the spec and tasks | reviewed by the user, 2026-12-05 |

Withdrawn: keeping `branch` and `merge` as the saved values with new labels (interview Q2, option A);
keeping a separate OpenCode advice file (interview Q3, option B); a welcome message also written to a
file (interview Q1, option C); setup committing every change in the working tree (interview Q4, option B).

## Acceptance

- [x] Setup accepts the harness values Claude Code, Codex, OpenCode and Kiro, and refuses any other.
      Check: `node --test tests/init.test.mjs`
- [x] Setup writes Kiro's skills into Kiro's project folder through the Kiro target, and every advice
      file it names exists. Check: `node --test tests/init.test.mjs`
- [x] The OpenCode advice file no longer exists, and the Codex advice says that OpenCode reads the same
      folder. Check: `node -e "const f=require('fs');if(f.existsSync('skills/loom-init/references/harness-opencode.md')||!f.existsSync('skills/loom-init/references/harness-kiro.md'))process.exit(1)"`
- [x] Setup refuses the removed profile option and writes no agent profile. Check: `node --test tests/init.test.mjs`
- [x] Setup saves one of the four finish values, converts the saved `branch` and `merge` once, defaults
      to `commit-branch`, and refuses any other value. Check: `node --test tests/init.test.mjs`
- [x] Setup commits only the paths it wrote, removed or installed, as `chore: set up loom`. With other
      changes staged it commits nothing and says so. With nothing to change it makes no commit.
      Check: `node --test tests/init.test.mjs`
- [x] A new setup adds the worktree folder and the merge lock to the ignore file, and a rerun adds no
      duplicate. Check: `node --test tests/init.test.mjs`
- [x] The setup skill asks CI first, then the local commit hook only, and asks nothing about profiles.
      It asks its questions in the layout of the interview skill, with a recommendation on each.
      Check: reading the setup skill
- [x] After its commit, the setup skill shows a welcome message in chat only. It recommends loom-interview
      and loom-roadmap, and leaves the owner to choose the order. Check: reading the setup skill
- [x] loom-implement describes the four finish modes as D2, D11, D12, D13 and P1 to P3 set them, and it
      stops on a finish value it does not know. Check: `node -e` phrase check in the task, and reading
- [x] loom-implement's review step runs loom-review. A passing review ends the run; a remaining blocking
      finding becomes a task, as now. Check: reading loom-implement
- [x] loom-review runs alone or from loom-implement, fixes in-spec findings up to two rounds with one
      commit per fix, and writes out-of-spec changes as proposals. Check: reading loom-review
- [x] loom-review keeps the attribution line, and its folder carries the MIT copyright and permission
      notice. Check: the verify command of its task
- [x] loom-autopilot requires `commit-branch-merge` and keeps its fast-forward-only merge. loom-equip
      names the Kiro agent flag when Kiro is configured. Check: reading both skills
- [x] The skill test list, the managed block, the repository's table in AGENTS and the README name
      loom-review and the new harness and finish modes. Check: `node --test tests/skills.test.mjs` after the sync task
- [x] Two decision records supersede the finish and harness records, and the decision index lists the
      new ones. Check: `node .loom/validate.mjs check`
- [x] The repository's saved finish value is `commit-branch-merge`, and its profiles key is gone.
      Check: `node -e "const c=JSON.parse(require('fs').readFileSync('.loom/config.json','utf8'));if(c.finish!=='commit-branch-merge'||'profiles' in c)process.exit(1)"`
- [x] The installed copies match their sources, the validator passes, and the full suite passes.
      Check: `node scripts/sync-skills.mjs && node .loom/validate.mjs check && node --test tests/*.test.mjs`
- [x] A setup run in a scratch repository with Kiro writes the Kiro skills and commits only its own
      paths. Check: the run's output, reported in the final report; see the risks below if it cannot run
- [x] Setup refuses a model option, saves no model, and stages nothing when other changes are staged.
      Check: `node --test tests/init.test.mjs`
- [x] The setup tests that do not check the skills CLI run without the package runner. Check: reading the test file
- [x] Setup finishes and commits its other paths when Git ignores some that the validator does not require. Check: `node --test tests/init.test.mjs`

## Out of scope

- Harness targets other than Kiro: Cursor, Windsurf, Roo Code, Cline, Gemini CLI, GitHub Copilot and the rest.
- Changes to the validator and its checks.
- The two parallel sub-agents of the original code-review skill. loom-review runs one pass for a direct call.
- Removing profile files that an owner already has, or the owner's own delegation to profile agents.
- A setup option to turn off the setup commit.
- Changes to loom-review-proposed, and any conversion of finish values other than setup's own.

## Technical shape

Setup changes in four places: the harness list and its install step, which gains a third shared folder for
Kiro; the option handling, which loses the profile option and gains the four finish values with the
one-time conversion; the setup commit, which tracks every path setup writes and stages only those; and the
ignore lines for a new repository. The setup skill changes its question order and layout, its advice files
for each harness, its commit report and its chat-only welcome message.

Loom-implement changes its finish step into four branches that share the existing merge steps, and its
review step calls loom-review. Loom-review is a new skill folder with its own license file, registered beside the
other skills. Loom-autopilot and loom-equip change only their mentions of the finish
value and the harnesses. The repository's managed block, its table, the skill test list and the README
name the new skill and harness. The repository's sync command refreshes the installed copies and the lock
file, and the repository's own saved config takes the new finish value.

## Risks and unverified facts

- The Kiro target and folder come from the skills CLI's agent table and from kiro.dev. Neither has been
  run in a scratch project. The last acceptance item settles it; if the package runner cannot be reached,
  it is reported as not run.
- Setup and the sync command call the package runner, which needs network access. If it fails, the task
  stops, reports the output, and does not edit the copies by hand.
- The running session's loom-implement text names only `merge`. Once the repository's config changes to
  `commit-branch-merge` in the last task, the closing step treats that value as the merge procedure, with
  no conflict resolution needed for a fast-forward, and says so in the report.
- A repository whose saved value is still `merge` stops loom-implement and loom-autopilot until setup is
  run again to convert it (P1).
- The validator compares installed copies with the lock file, not with their sources. The source-to-copy
  comparison is the drift test, which passes only after the sync task.
- In `commit-branch-merge`, a rebased work branch is checked and tested again but not reviewed again (P3).
- A `do-nothing` run's work is uncommitted. The overlap check reads committed task files, so an owner must
  not start an overlapping work item while such a worktree is still uncommitted.
- undecided: none.

## Provenance

- Interview 20261203-2002-loom-init-fixes: rounds 1 to 3, the settled requests S1 to S5, and decision D16
  from the harness question.
- Research record 20261204-0653-harness-support-kiro, status current.
- Work item 20261204-0659-worktree-isolation (done): decisions D1 to D9 and its out-of-scope list.
- Decision records 20261203-1430-finish-by-branch-or-merge and 20261203-0942-three-harnesses-and-optional-profiles,
  superseded by 20261204-1440-four-finish-modes and 20261204-1441-kiro-without-agent-profiles.
