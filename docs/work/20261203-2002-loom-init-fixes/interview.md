---
work_item: 20261203-2002-loom-init-fixes
created: 2026-12-03T20:02:00+07:00
---

# Interview: loom-init fixes after the capslang test

## Facts

| Fact | State | Source |
|---|---|---|
| loom-init asks Q1 harnesses, Q2 extras and Q3 finish in one plain message | verified | skills/loom-init/SKILL.md:18-37 |
| The CI provider question sits inside Q2 extras, after the hook item | verified | skills/loom-init/SKILL.md:25-29 |
| Setup does not commit; it shows git status and asks whether to commit | verified | skills/loom-init/SKILL.md:65 |
| No welcome message exists in the script or the skill | verified | skills/loom-init/scripts/init.mjs (whole file), skills/loom-init/SKILL.md (whole file) |
| Harnesses are fixed to three values | verified | skills/loom-init/scripts/init.mjs:17 |
| Agent profiles are written to `.claude/agents` and `.opencode/agents`; Codex gets none | verified | skills/loom-init/scripts/init.mjs:18, 124-128, 290-304 |
| Profile templates exist for two harnesses | verified | skills/loom-init/templates/profiles/ (claude-code, opencode) |
| loom-implement refers to the profiles in step 4 and in its Agents section | verified | skills/loom-implement/SKILL.md:72, 121-125 |
| This repository has no `.claude/agents` or `.opencode` folder | verified | Glob in the repository root |
| Saved finish values are `branch` and `merge`; loom-implement reads them | verified | skills/loom-init/scripts/init.mjs:94-95; skills/loom-implement/SKILL.md:88-119 |
| OpenCode reads `.agents/skills/` and `.claude/skills/`, the same folder as Codex | verified | skills/loom-init/references/harness-opencode.md:3 (the vendor docs are linked there and not re-checked) |
| The user's global instructions delegate loom-implement work to `loom-implementer` and review to `loom-reviewer` | verified | user's global CLAUDE.md, "Lead/implementer workflow" |
| mattpocock/skills has a `code-review` skill that reviews a diff against standards and spec with two parallel sub-agents | verified | github.com/mattpocock/skills, skills/engineering/code-review/SKILL.md (read by a researcher; raw.githubusercontent.com failed, the github.com page was used) |
| mattpocock/skills is MIT, Copyright (c) 2026 Matt Pocock | verified | github.com/mattpocock/skills/blob/main/LICENSE |
| The full list of skill folders in mattpocock/skills | unverified | README reference section only; a folder without a README link may be missing |
| AGENTS.md requires the attribution line for adapted material | verified | AGENTS.md, "Rules" |
| `init.mjs` lists the shared skills by name, so a new skill must be added there | verified | skills/loom-init/scripts/init.mjs:13-16 |
| The current `merge` mode fast-forwards only, never makes a merge commit, and never pushes | verified | skills/loom-implement/SKILL.md:99-119 |
| Which harnesses the `skills` CLI supports beyond these three, for example kiro | unverified | would be settled by `/loom-research` on the skills CLI agent list |
| Whether `skills@1.10.0` writes into the folder kiro reads | unverified | would be settled by `/loom-research` |

## Settled by the request

These come from the user's message. They are recorded here so later rounds do not ask them again.

- S1. Questions in chat use the interview format: one numbered block per question, options on their own lines, a recommendation on each.
- S2. The CI provider question is asked first, before the extras.
- S3. Agent profiles are removed as a feature of loom-init.
- S4. After setup succeeds, setup commits, with a welcome message and guidance on roadmap or interview.
- S5. Harness support is not decided in this interview. It waits for `/loom-research`.

## Rounds

### Round 1

❓ **Q1** - **Should the welcome message be shown in chat only, with interview recommended first?**

Setup commits after it finishes, so the welcome message is the first thing a new user reads. It can
appear only in the chat reply, or also in a file such as `docs/WELCOME.md`. The first recommendation
decides whether a new user starts by describing the app (interview) or by listing plans (roadmap).
Interview is recommended, because a new repository has no plans yet, but the app itself is still unknown.
Choose whether to A, B or C.

- **A:** Chat reply only, recommending `loom-interview` first.
  - Purpose: no extra file; the user reads it once.
  - Pros: AGENTS.md asks to create only the files a task needs.
  - Cons / risk: the message is gone after the chat closes.
- **B:** Chat reply only, recommending `loom-roadmap` first.
  - Purpose: same as A, with the plan list first.
  - Pros: suits a repository whose plans are already known.
  - Cons / risk: a new user without plans has nothing to put in the roadmap.
- **C:** Chat reply and `docs/WELCOME.md`, recommending `loom-interview` first.
  - Purpose: the message stays in the repository for later readers.
  - Pros: it can be read after the chat ends.
  - Cons / risk: one more file to keep in sync.

➡️ **Recommend: A** - no extra file, and interview suits a repository with no plans yet.

---

❓ **Q2** - **Should the finish modes keep their saved values and change only their labels?**

Setup saves the finish mode as `branch` or `merge`, and loom-implement reads those two values. The
question wording calls them "branch & merge mode", which a new user cannot tell apart. Labels can
say what happens: `merge` commits and merges into the default branch when the review passes, and
`branch` only creates the work branch. Renaming the saved values also changes loom-implement and
needs a conversion for every earlier `.loom/config.json`. Choose whether to A or B.

- **A:** Keep `branch` and `merge` as saved values; change only the question labels to
  two Thai labels meaning "commit and merge as soon as the work is done" and "only create a new branch".
  - Purpose: clearer question, no migration.
  - Pros: loom-implement and existing configs stay as they are.
  - Cons / risk: the saved value names still mean less than their labels.
- **B:** Rename the saved values too, for example `commit-merge` and `branch-only`, and convert older configs.
  - Purpose: saved values match the labels.
  - Pros: the config reads clearly.
  - Cons / risk: touches init.mjs, loom-implement and every earlier config.

➡️ **Recommend: A** - the labels solve the confusion, and the migration cost is not worth it.

---

❓ **Q3** - **Should OpenCode lose its own reference file and be covered in the Codex advice?**

OpenCode reads `.agents/skills/`, the folder Codex reads. Its advice file therefore repeats the Codex
case, apart from the profile lines that Q5 removes. Folding OpenCode into the Codex advice keeps one
file for one folder. Choose whether to A or B.

- **A:** Delete `references/harness-opencode.md`; add one line to the Codex advice saying OpenCode
  works the same way.
  - Purpose: one advice file for the shared `.agents/skills` folder.
  - Pros: less to maintain; the two notes cannot drift apart.
  - Cons / risk: if OpenCode gets its own folder later, the file must come back.
- **B:** Keep `references/harness-opencode.md` with only its skill-related lines.
  - Purpose: a separate file per harness, as now.
  - Pros: room for OpenCode-specific advice.
  - Cons / risk: two files repeat the same instructions.

➡️ **Recommend: A** - OpenCode reads the same folder as Codex, so one note is enough.

---

❓ **Q4** - **Should setup commit only the files it wrote, and stop when other changes are staged?**

Setup now commits after it finishes. If the owner already has staged changes, a commit that takes
the whole index would include their unrelated work. Committing only the paths setup writes or
changes keeps the commit small and reviewable. Choose whether to A, B or C.

- **A:** Stage only the paths setup wrote or changed, commit them as `chore: set up loom`, and stop
  with a message when other changes are already staged.
  - Purpose: a commit that holds only the setup.
  - Pros: no unrelated work gets into the commit.
  - Cons / risk: the setup must track its own paths.
- **B:** Commit everything in the working tree.
  - Purpose: simplest command.
  - Pros: nothing is left unstaged.
  - Cons / risk: unrelated edits land in the setup commit.
- **C:** Keep asking before committing, as now.
  - Purpose: no automatic commit.
  - Pros: nothing is committed without a question.
  - Cons / risk: contradicts the request to commit at once.

➡️ **Recommend: A** - it meets the request and keeps the owner's unrelated work out of the commit.

---

❓ **Q5** - **Should loom-implement keep its optional mention of profiles when they are removed from setup?**

Removing the profile feature from setup is settled. The open part is loom-implement. Its step 4 and
Agents section use `loom-implementer` and `loom-reviewer` only "when present", so they still work
with a profile the owner created. The user's global instructions delegate to those two agents, so
removing the mention from loom-implement may change how the owner's own sessions behave. Choose
whether to A or B.

- **A:** Remove the profile feature from loom-init only: `init.mjs` options, both template folders,
  the harness advice lines and Q2 option C. loom-implement keeps its "when present" wording.
  - Purpose: setup no longer writes profiles; existing profile files stay where they are.
  - Pros: the owner's delegation through their own profile files keeps working.
  - Cons / risk: loom-implement still names a feature that setup no longer offers.
- **B:** Remove the profile feature everywhere, including the loom-implement step 4 and Agents section.
  - Purpose: no mention of profiles anywhere in loom.
  - Pros: one consistent story.
  - Cons / risk: the owner's global delegation to `loom-implementer` has no repository reference to follow.

➡️ **Recommend: A** - it removes the feature you asked for without changing loom-implement's behavior.

---

**Open, not asked in this round**

- Harness support beyond Claude Code, Codex and OpenCode, for example kiro. It waits for `/loom-research`.
  Facts are listed as unverified above.

### Round 1 answers

- **Q1 (welcome):** A+B. Welcome message in chat only. Recommend both `loom-interview` and
  `loom-roadmap`; the user picks which to start with.
- **Q2 (finish modes):** B. Rename the saved values and add four modes:
  `do-nothing`, `commit-branch` (default), `commit-branch-merge`, `commit-branch-merge-push`.
  User's wording for each mode:
  - `commit-branch-merge`: suited to someone who does not want to merge by hand; the agent resolves
    conflicts itself, except conflicts beyond its authority, such as a serious problem, which it asks about.
  - `commit-branch-merge-push`: the full cycle, for projects run mostly by automation.
  Open sub-questions are in round 2.
- **Q3 (harnesses):** A, plus: most well-known harnesses read `.agents/`; Claude Code is the exception.
  Kiro is expected to behave the same, unverified. Other harnesses wait for `/loom-research`.
- **Q4 (commit scope):** A. Stage only the paths setup writes or changes, commit as `chore: set up loom`,
  stop when other changes are already staged.
- **Q5 (profiles):** A. Remove the setup of the `loom-implementer` and `loom-reviewer` agent profiles.
  Keep the loom-implement skill and the other skills as they are.
- **New request:** add a skill `loom-review`, adapted from mattpocock/skills and fitted to loom.
  Scope is open, see round 2.

### Round 2

Facts for this round, verified in skills/loom-implement/SKILL.md:88-119: the current `merge` mode
fast-forwards only, never makes a merge commit, stops on any state it does not expect, and never
pushes. The new modes change each of these rules, so they need decisions.

❓ **Q6** - **Should `do-nothing` keep one commit per task on the current branch, with no branch, merge or push?**

loom-implement commits each task, so `do-nothing` cannot skip commits without breaking its evidence trail.
Keeping per-task commits on the current branch matches the rules. Choose whether to A or B.

- **A:** Implement and commit each task on the current branch; stop there.
  - Purpose: the work is done and recorded, nothing else changes.
  - Pros: the loom evidence trail stays intact.
  - Cons / risk: the owner must merge or push by hand.
- **B:** Implement and leave the changes uncommitted.
  - Purpose: the owner reviews everything before any commit.
  - Pros: no commit is made without a look.
  - Cons / risk: it breaks the one-commit-per-task rule and the evidence trail.

➡️ **Recommend: A** - it keeps the rules and still does nothing beyond the work itself.

---

❓ **Q7** - **Should `commit-branch-merge` resolve a conflict itself only when both sides are plain, non-overlapping text edits and checks still pass?**

Resolving conflicts on its own is the point of this mode, but a wrong resolution can drop work silently.
A narrow rule resolves the easy cases and asks on the rest. Choose whether to A, B or C.

- **A:** Resolve only non-overlapping text edits, then run `node .loom/validate.mjs check` and the task's
  verify command; ask on any other conflict or on a failing check.
  - Purpose: automation for easy conflicts, a person for the rest.
  - Pros: a wrong merge is unlikely to pass both checks.
  - Cons / risk: the rule needs a clear definition of "non-overlapping".
- **B:** Resolve any text conflict; ask only when the checks fail.
  - Purpose: fewer questions.
  - Pros: most work finishes unattended.
  - Cons / risk: a wrong resolution can pass the checks and still lose intent.
- **C:** Never resolve; always stop and ask on a conflict.
  - Purpose: a person decides every conflict.
  - Pros: no silent resolution.
  - Cons / risk: the mode no longer saves work.

➡️ **Recommend: A** - it saves work on easy conflicts and keeps a person on the rest.

---

❓ **Q8** - **Should `commit-branch-merge-push` push the default branch right after a clean merge, without asking?**

The current `merge` mode never pushes (loom-implement SKILL.md:117). The new full-cycle mode is meant for
automation, so it pushes without asking, but only after every check passes and a remote exists.
Choose whether to A or B.

- **A:** Push the default branch after a clean merge; stop with the reason when there is no remote,
  a failed check or a conflict.
  - Purpose: the full cycle with no question.
  - Pros: suits automated projects.
  - Cons / risk: a bad merge reaches the remote before a person reads it.
- **B:** Push after a clean merge, but ask first each time.
  - Purpose: one question before every push.
  - Pros: a person sees the commits first.
  - Cons / risk: it is no longer automatic.

➡️ **Recommend: A** - it matches the mode's purpose, and every stop condition still holds before the push.

---

❓ **Q9** - **Should the old saved values convert automatically: `branch` to `commit-branch` and `merge` to `commit-branch-merge`?**

`branch` and `merge` are saved in existing `.loom/config.json` files, and loom-implement reads them.
Converting them once keeps one set of names. Choose whether to A or B.

- **A:** Setup converts the old values once and writes the new names.
  - Purpose: one vocabulary for every repository.
  - Pros: no alias code left behind.
  - Cons / risk: setup changes an existing config file once.
- **B:** Keep reading the old values as aliases forever.
  - Purpose: no config change.
  - Pros: nothing is rewritten.
  - Cons / risk: two names for the same mode stay in the code.

➡️ **Recommend: A** - a one-time conversion is cheaper than an alias that never goes away.

---

Q10 to Q13 below cover the `loom-review` skill.

❓ **Q10** - **Should `loom-review` be a standalone review skill, and should loom-implement step 4 call it?**

The mattpocock `code-review` skill reviews a diff against two things: the repository's standards and the
spec. loom-implement step 4 already reviews a work item against its spec, so two reviews would overlap.
Making `loom-review` standalone and having step 4 call it keeps one review procedure. Choose whether to A, B or C.

- **A:** `loom-review` works on any diff or branch and on a work item; loom-implement step 4 calls it.
  - Purpose: one review procedure for both uses.
  - Pros: fixes are made in one place.
  - Cons / risk: loom-implement's step 4 wording changes.
- **B:** `loom-review` is standalone; loom-implement step 4 stays as it is.
  - Purpose: a new skill with no change to existing ones.
  - Pros: nothing else moves.
  - Cons / risk: two review procedures to keep in step.
- **C:** `loom-review` replaces loom-implement step 4.
  - Purpose: a single skill.
  - Pros: smallest surface.
  - Cons / risk: loom-implement must be rewritten around it.

➡️ **Recommend: A** - one review procedure, called from the place that needs it.

---

❓ **Q11** - **Should the review run as one pass with two headings, instead of two parallel sub-agents?**

The mattpocock original runs two sub-agents in parallel, one for standards and one for the spec. loom's
own rules ask for sub-agents only when the owner asks, and the owner wants to spend few tokens on the Pro
plan. One pass with two headings gives the same two reports at a lower cost. Choose whether to A or B.

- **A:** One pass by the reviewing agent, reporting the standards and spec axes under separate headings.
  - Purpose: the same two reports for less cost.
  - Pros: no sub-agent spend.
  - Cons / risk: one agent holds both checks, so it may skip one under a long diff.
- **B:** Two parallel sub-agents, as in the original.
  - Purpose: each axis gets its own context.
  - Pros: separate context per axis.
  - Cons / risk: the cost the owner wants to avoid.

➡️ **Recommend: A** - it matches the owner's cost rule and still gives both reports.

---

❓ **Q12** - **Should a review of a work item write `review.md`, and a review of anything else print to chat only?**

loom-implement already writes `review.md` in the work item folder. Writing the same file from
`loom-review` keeps the record. A diff with no work item has no folder to write to. Choose whether to A or B.

- **A:** With a work item id, write `docs/work/<id>/review.md`; otherwise print the report in chat.
  - Purpose: the record stays in the work item, and ad-hoc reviews need no file.
  - Pros: no new file for an ad-hoc review.
  - Cons / risk: two output paths to describe.
- **B:** Always print in chat only.
  - Purpose: one output path.
  - Pros: simplest.
  - Cons / risk: work-item reviews lose their file record.

➡️ **Recommend: A** - a work item keeps its record, and ad-hoc reviews stay light.

---

❓ **Q13** - **Should the skill keep the attribution line and also copy the MIT copyright notice?**

The mattpocock `code-review` skill is MIT licensed, copyright 2026 Matt Pocock. AGENTS.md requires the line
`Adapted from mattpocock/skills (MIT).`. The MIT license also asks that the copyright and permission notice
stay with substantial copies. Choose whether to A or B.

- **A:** Keep the attribution line and add the copyright and permission notice in the skill's folder.
  - Purpose: meets AGENTS.md and the MIT license.
  - Pros: no legal gap.
  - Cons / risk: one more file in the skill.
- **B:** Keep the attribution line only.
  - Purpose: meets AGENTS.md only.
  - Pros: no extra file.
  - Cons / risk: the MIT notice requirement is not met for copied text.

➡️ **Recommend: A** - the MIT notice is a condition of reuse, not an extra.

---

### Round 2 answers

- **Q6 (do-nothing):** B. The user's words: `do-nothing` means the code is finished and left as it is.
  This breaks loom-implement's one-commit-per-task rule (SKILL.md step 3 and 5). The user accepted that
  knowingly; the spec must state the exception explicitly.
- **Q7 (conflict scope):** A. Resolve only non-overlapping text edits; run `node .loom/validate.mjs check`
  and the task's verify command; ask on any other conflict or failing check.
- **Q8 (push):** A. Push the default branch after a clean merge, with no question; stop with the reason when
  there is no remote, a check fails, or a conflict remains.
- **Q9 (old values):** A. Setup converts `branch` to `commit-branch` and `merge` to `commit-branch-merge`, once.
- **Q10 (loom-review role):** C, as the user described it: loom-review is part of loom-implement, split out
  so the user can run an explicit review on its own. An explicit review writes an md log of what happened and
  how to proceed. The review also fixes what it finds instead of only reporting (fix policy: Q14).
  Interpretation: loom-implement's review step is performed by loom-review; loom-review also runs alone.
- **Q11 (review pass shape):** the user clarified: when loom-review is called directly, one pass with two
  headings (A); when loom-implement calls it, a sub-agent instead (B).
- **Q12 (log for loom-implement):** A. loom-implement writes `docs/work/<id>/review.md`. For a direct
  loom-review call the user is unsure; reopened as Q12 in round 3.
- **Q13 (attribution and MIT notice):** A.

### Round 3

❓ **Q12** - **When `loom-review` runs alone, should its md log go to the work item folder, and be shown in chat when there is no work item?**

Q10 asks for an md log of an explicit review, but a review with no work item has no folder to belong to.
A new folder for these logs would also need a layout entry in AGENTS.md. Choose whether to A, B or C.

- **A:** With a work item id, write `docs/work/<id>/review.md`; without one, print the report in chat only.
  - Purpose: the log belongs to a work item; no new folder.
  - Pros: fits the existing layout.
  - Cons / risk: a review without a work item leaves no file.
- **B:** Always require a work item id and ask for one when missing.
  - Purpose: every review has a log.
  - Pros: no review goes unrecorded.
  - Cons / risk: an extra question for ad-hoc reviews.
- **C:** Always write `docs/review/<date>-<slug>.md`, and add the folder to the AGENTS.md layout.
  - Purpose: a log for every review, with no work item needed.
  - Pros: no question asked.
  - Cons / risk: a new folder to maintain.

➡️ **Recommend: A** - a log belongs with the work it judges, and no new folder is needed.

---

❓ **Q14** - **When `loom-review` finds a problem, should it fix it in the same run, within the spec and up to two fix rounds?**

Your words: the review should act on what it finds, for example refactor once it knows what to change.
The fix policy sets how far that goes. Each fix is re-checked by its verify command and the validator,
and each is its own commit. Choose whether to A, B or C.

- **A:** Fix every finding that falls within the spec, up to two fix rounds. Each fix is a separate commit,
  logged in the review file. A change beyond the spec is written up as a proposal, not applied.
  - Purpose: the review ends with the problems fixed.
  - Pros: refactors happen in the same run, as you asked.
  - Cons / risk: a fix can change behavior the spec did not cover; the two-round cap limits the damage.
- **B:** Fix only findings that break an acceptance item or a repository rule; write refactor suggestions
  down but do not apply them.
  - Purpose: fixes stay narrow.
  - Pros: no refactor surprises.
  - Cons / risk: refactors you want wait for another run.
- **C:** Report only, as loom-implement does now.
  - Purpose: the person decides every change.
  - Pros: no automatic edits.
  - Cons / risk: contradicts your request.

➡️ **Recommend: A** - it matches your request, and the two-round cap and per-fix commits keep it reviewable.

---

### Round 3 answers

- **Q12 (log for a direct review without a work item):** A. With a work item id, write
  `docs/work/<id>/review.md`; without one, print the report in chat only.
- **Q14 (fix policy):** A. Fix every finding within the spec, up to two fix rounds; each fix is its own
  commit, logged in the review file; changes beyond the spec are written up as proposals.

**Pending, not asked yet**
- Harness support beyond Claude Code, Codex, OpenCode and the `.agents` family. It waits for `/loom-research`.
  The interview stays open until that answer, or until the user closes it without it.

## Decisions

| # | Question | Chosen | Round |
|---|---|---|---|
| S1 | Chat question format | Interview format, one block per question | request |
| S2 | CI provider question first | Asked before the extras | request |
| S3 | Remove agent profile setup from loom-init | Removed; loom-implement kept as is | request |
| S4 | Commit after setup, with welcome and guidance | Commit added | request |
| S5 | Harness support | Settled by D16 | request |
| D1 | Welcome message | Chat only, recommend interview and roadmap | 1 |
| D2 | Finish modes | Renamed; four modes (do-nothing, commit-branch, commit-branch-merge, commit-branch-merge-push) | 1 |
| D3 | OpenCode reference | Folded into Codex advice; other harnesses pending | 1 |
| D4 | Commit scope | Only paths setup writes; stop on other staged changes | 1 |
| D5 | Profile setup | Removed from loom-init; loom-implement unchanged | 1 |
| D6 | do-nothing mode | Code is finished and left uncommitted; accepted exception to one-commit-per-task | 2 |
| D7 | commit-branch-merge conflicts | Resolve only non-overlapping text edits, then checks; ask otherwise | 2 |
| D8 | commit-branch-merge-push | Push after clean merge without asking; stop on any failed condition | 2 |
| D9 | Old finish values | Converted once: branch to commit-branch, merge to commit-branch-merge | 2 |
| D10 | loom-review role | Part of loom-implement's review step, also callable alone; explicit runs write md log | 2 |
| D11 | Review pass shape | Direct call: one pass with two headings; called from loom-implement: sub-agent | 2 |
| D12 | Log for loom-implement | `docs/work/<id>/review.md` | 2 |
| D13 | Attribution and MIT notice | Keep attribution line and add MIT notice in the skill folder | 2 |
| D14 | Log for a direct review without a work item | With a work item id, `docs/work/<id>/review.md`; otherwise chat only | 3 |
| D15 | Fix policy for loom-review | Fix all in-spec findings, up to two rounds, one commit per fix; out-of-spec as proposals | 3 |
| D16 | Harness support beyond the three | Kiro added as a fourth harness (`.kiro/skills/` via `kiro-cli`, `AGENTS.md`); Windsurf, Roo Code, Cline, Gemini CLI and GitHub Copilot not added; research in `docs/research/20261204-0653-harness-support-kiro.md` | 4 |

Interview closed on 2026-12-04. Next: `loom-spec-and-implement 20261203-2002-loom-init-fixes`.
