---
work_item: 20261203-1423-merge-after-implement
created: 2026-12-03T14:23:40+07:00
---

# Interview: what happens to the branch after loom-implement finishes

The user's words, translated from Thai: after loom-implement finishes it should be possible to merge
into main right away, to save time. The behaviour should perhaps be configurable, merging at once or
leaving the branch, because some people require a pull request in real work. The user works alone and
finds merging straight into main convenient for now.

## Facts

| Fact | State | Source |
|---|---|---|
| A decision in force says loom-implement works on a branch per work item, asks before pushing and opening a pull request, stops at the commit without a remote and lets a person merge; local merge was rejected | verified | docs/decisions/20261203-1031-sequential-work-on-a-branch.md |
| A decision in force names the person who merges as the check on the agent's own choices | verified | docs/decisions/20261203-0938-end-with-explicit-commands.md |
| The work branch is created from the current branch, and its source branch name is not recorded; the review records only a base commit | verified | skills/loom-implement/SKILL.md, section 1; templates/review.md |
| Setup saves harnesses, ci, hook, profiles and model in `.loom/config.json` and rewrites the file with known keys only, so a new key must be added to setup | verified | skills/loom-init/scripts/init.mjs |
| With CI on, setup recommends branch protection that requires pull requests | verified | skills/loom-init/references/protect.md |

## Rounds

### Round 1

**Q1. Make the behaviour a repository setting with a per-run override?**
- A: A setting in `.loom/config.json`, asked by loom-init, which the user's words in a run may
  override for that run.
- B: No setting; the user says it each run.
- C: No setting; loom-implement asks at the end of every run.
- Recommendation: A.
- Answer: A.

**Q2. Offer three modes with leaving the branch as the default?**
- A: `branch` (today's behaviour, default), `merge` (merge locally) and `pr` (push and open a pull
  request, still asking first).
- B: `branch` and `merge` only.
- C: Three modes with `merge` as the default.
- Recommendation: A.
- Answer: A. Also, set this repository to merge without waiting, because the user works alone.

**Q3. In merge mode, merge without asking after a passing review?**
- A: Merge without asking and list the proposed decisions in the report.
- B: Merge without asking only when the work item has no proposed decision and no accepted debt;
  otherwise ask.
- C: Always ask once before merging.
- Recommendation: A.
- Answer: A.

**Q4. Merge into the default branch only when it can fast-forward and carries nothing unrelated?**
- A: Merge into the default branch by fast-forward only; stop and ask when it has moved, or when the
  work branch would bring commits that predate the work item.
- B: Merge into the default branch, creating a merge commit when needed; stop on conflicts.
- C: Merge back into whichever branch the work branch started from, recording its name.
- Recommendation: A.
- Answer: A.

**Q5. Keep asking before any push, also after a local merge?**
- A: Never push without asking.
- B: Push the default branch automatically after merging.
- Recommendation: A.
- Answer: A. The user added that pushing stays their own job and they push themselves.

**Q6. Delete the work branch after a successful merge?**
- A: Delete it with the safe delete that refuses unmerged branches.
- B: Keep it.
- Recommendation: A.
- Answer: A.

### Round 2

**Q7. How should `branch` and `pr` differ, given that `branch` already asks to push and open a pull
request?** Asked while writing the spec.
- A: Two modes only, `branch` and `merge`.
- B: Three modes with `pr` as the default.
- C: Three modes with `branch` as the default and asking nothing.
- Recommendation: A.
- Answer: A. This replaces the three modes chosen in Q2.

## Decisions

| # | Question | Chosen | Round |
|---|---|---|---|
| D1 | Where the behaviour lives | A: a repository setting asked by loom-init, which the user may override for one run | 1 |
| D2 | Modes and default | A: branch (default), merge and pr; this repository is set to merge | 1 |
| D3 | Asking in merge mode | A: merge without asking after a passing review and list the proposed decisions | 1 |
| D4 | Merge safety | A: fast-forward into the default branch only; stop and ask when it moved or unrelated earlier commits would come along | 1 |
| D5 | Pushing | A: never push without asking; after a local merge the user pushes themselves | 1 |
| D6 | Work branch after merge | A: delete it with the safe delete | 1 |
| D7 | Whether to keep a pr mode (replaces the modes in D2) | A: two modes only, branch and merge | 2 |
