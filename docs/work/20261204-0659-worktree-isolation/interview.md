---
work_item: 20261204-0659-worktree-isolation
created: 2026-12-04T06:59:18+07:00
---

# Interview: run loom-implement in git worktrees so work items can run in parallel

## Facts

| Fact | State | Source |
|---|---|---|
| A branch can be checked out in only one worktree at a time: `git worktree add` on a branch already in use fails with `already used by worktree` | verified | scratch repository in this session: `git worktree add ../wt-a loom/a` then `git worktree add ../wt-a2 loom/a` returned exit 128 |
| Inside a worktree, `git switch main` fails while the main checkout holds `main` | verified | same scratch test: exit 128 |
| `git merge --ff-only loom/a` run in the main checkout works after a commit made in a worktree | verified | same scratch test: exit 0, fast-forward |
| loom-implement's merge mode runs `git switch <default>`, then `git merge --ff-only loom/<id>` | verified | skills/loom-implement/SKILL.md:114-115 |
| Each task file has an `owns` list of paths, and the validator requires at least one | verified | .loom/validate.mjs:369; tasks in docs/work/20261203-2047-roadmap-autopilot/tasks/ |
| The work item for `loom/<id>` branches is one per work item, so two different work items use different branches | verified | skills/loom-implement/SKILL.md:114-115 and the loom-implement merge rules |
| Another work item, `docs/work/20261203-2047-roadmap-autopilot/`, is untracked and `status: active`, last changed 06:57 today | verified | `ls` and `git status` in this checkout |
| That other work item is running right now | unverified | no linked session is listed; a run could be outside this app |
| The checkout holds no worktree of ours; `git worktree list` shows only `main` | verified | `git worktree list` in this checkout |
| Clones at `../loom-backup` and `../loom-clone-test` are separate clones, not worktrees | verified | `ls` on the parent folder; `git worktree list` in this checkout shows neither |
| Setup commit stops when other changes are already staged | verified | docs/work/20261203-2002-loom-init-fixes/interview.md, D4 |
| The interview for loom-init fixes is closed; its spec is not written | verified | docs/work/20261203-2002-loom-init-fixes/interview.md, closing line |

## Rounds

### Round 1

Questions continue from Q15, since the loom-init interview used Q1 to Q14.

❓ **Q15** - **Should loom-implement always run each work item in its own worktree?**

Two implement runs in one checkout share the index and the working tree, so one run's `git add` can
pick up the other's files (see D4). Git allows a branch in one worktree only, so `loom/<id>` branches
do not collide, but the default branch can be checked out in just one place. Choose whether to A, B or C.

- **A:** Always: each work item gets its own worktree on its own `loom/<id>` branch.
  - Purpose: parallel runs never share an index or a working tree.
  - Pros: deterministic; no mode to remember.
  - Cons / risk: more folders on disk; each worktree needs its own dependencies installed.
- **B:** Off by default, switched on in `.loom/config.json`.
  - Purpose: keeps single-run use exactly as now.
  - Pros: no change for existing repositories.
  - Cons / risk: parallel runs fail in the default setting.
- **C:** Automatic: a worktree is created only when another work item is active.
  - Purpose: pays the cost only when needed.
  - Pros: no change for the single-run case.
  - Cons / risk: the first run and the second run then differ in place, which is hard to reason about.

➡️ **Recommend: A** - one rule with no hidden state; the disk cost is small next to a mixed commit.

---

❓ **Q16** - **Should two work items run in parallel only when their `owns` paths do not overlap?**

Each task already lists the paths it owns, so the runner can check whether two active work items can touch
the same files. The other roadmap-autopilot item owns `AGENTS.md` and skill copies that the loom-init
work also touches. Choose whether to A, B or C.

- **A:** Start a second work item in parallel only when no `owns` path of the active items overlaps; otherwise queue it.
  - Purpose: parallel only where it is safe.
  - Pros: no conflict is created on purpose.
  - Cons / risk: the check trusts the `owns` lists being accurate.
- **B:** Always one work item at a time, however independent.
  - Purpose: simplest.
  - Pros: no overlap rule to maintain.
  - Cons / risk: the async use you asked for is lost.
- **C:** Run in parallel regardless, and resolve conflicts at merge.
  - Purpose: maximum throughput.
  - Pros: no check.
  - Cons / risk: merges then fail late, after the work is done.

➡️ **Recommend: A** - it keeps the async use and checks the risk where the information already exists.

---

❓ **Q17** - **Should the merge always run from the main checkout, one merge at a time, with a lock file?**

The merge mode switches the default branch, which only the main checkout can hold (verified above).
Running every merge from the main checkout, with a lock so two merges do not interleave, keeps the
existing `--ff-only` rule. Choose whether to A, B or C.

- **A:** Merge from the main checkout only; take a lock file `.loom/merge.lock` for the duration; keep the
  existing stop conditions.
  - Purpose: merges never interleave and never switch the default branch from a worktree.
  - Pros: reuses the rules loom-implement already has.
  - Cons / risk: the lock can be left behind after a crash and needs a removal rule.
- **B:** Merge from any worktree with `git -C <main checkout>`, with no lock.
  - Purpose: no lock file to manage.
  - Pros: fewer moving parts.
  - Cons / risk: two merges can still race.
- **C:** Never merge automatically while another work item is active; stop and ask.
  - Purpose: a person orders the merges.
  - Pros: no race at all.
  - Cons / risk: removes the automation in merge mode during parallel runs.

➡️ **Recommend: A** - a single merge point with a visible lock is safer than two merges racing without one.

---

❓ **Q18** - **Should worktrees live in a sibling folder outside the repository?**

A worktree inside the repository folder appears as an untracked folder in every `git status`, and the
validator and the owner's tools would see it. A sibling folder such as `../<repo>-<id>` keeps the
repository clean. Choose whether to A, B or C.

- **A:** Sibling folder `../<repo>-<id>`, outside the repository.
  - Purpose: the repository folder holds only the main checkout.
  - Pros: `git status` stays clean; nothing for the validator to skip.
  - Cons / risk: the folder sits beside the repository, so it can be forgotten.
- **B:** Inside the repository, under `.loom/worktrees/`, added to `.gitignore`.
  - Purpose: everything for the repository in one place.
  - Pros: easy to find.
  - Cons / risk: needs an ignore rule; a nested checkout can confuse tools that walk the tree.
- **C:** The owner picks the folder each time.
  - Purpose: full control.
  - Pros: no rule.
  - Cons / risk: one more question for every run.

➡️ **Recommend: A** - it keeps the repository folder exactly as the owner expects.

---

❓ **Q19** - **When should a worktree be removed?**

A finished worktree holds a full copy of the files and its dependencies. Removing it after a successful
merge frees the space, but a stopped or blocked run may need its files to resume. Choose whether to A, B or C.

- **A:** Remove after a successful merge or a finished branch; keep it when a run stops or blocks.
  - Purpose: space is freed when the work is done; a stopped run can resume.
  - Pros: resume is possible.
  - Cons / risk: a stopped run leaves a folder behind until someone removes it.
- **B:** Keep every worktree until the owner removes it.
  - Purpose: nothing is lost.
  - Pros: simplest rule.
  - Cons / risk: disk use grows.
- **C:** Remove as soon as the run ends, whatever the outcome.
  - Purpose: no leftovers.
  - Pros: no leftover folder.
  - Cons / risk: a blocked run cannot resume from its files.

➡️ **Recommend: A** - a stopped run can resume, and a finished one does not keep a copy.

---

**Pending, not asked yet**
- Whether the loom-init-fixes spec waits for this interview. Both change loom-implement's merge step,
  so the two specs must agree.

## Decisions

| # | Question | Chosen | Round |
|---|---|---|---|
| D15 | Worktree for every work item | Always: each work item gets its own worktree on its own `loom/<id>` branch | 1 |
| D16 | Parallel runs | Start a second work item in parallel only when no `owns` path overlaps an active one; otherwise queue it | 1 |
| D17 | Merge point | Merge only from the main checkout, one at a time, under `.loom/merge.lock`; keep `--ff-only` and the existing stop rules | 1 |
| D18 | Worktree location | Inside the repository at `.loom/worktrees/`, git-ignored (the user's choice; recommended was a sibling folder outside the repository) | 1 |
| D19 | Worktree removal | Removed after a successful merge or a finished branch; kept when a run stops or blocks | 1 |

Interview closed on 2026-12-04. Consequences the spec must handle:
- The repository has no `.gitignore` (checked: `cat .gitignore` in the repository root returned no file), so D18 needs one, with `.loom/worktrees/` in it. loom-init must add the same line for new setups.
- With D15, `do-nothing` (Q6) leaves its finished code in the work item's worktree, not in the main checkout. The spec must state where the owner finds it.
- The lock file `.loom/merge.lock` needs a stale-lock rule. Proposed default: refuse, name the file, and let the owner remove it.
- Dependencies are not installed in a new worktree. Proposed default: leave that to the run, and say so in the report.

Next: `loom-spec-and-implement 20261204-0659-worktree-isolation`. The loom-init-fixes spec is not yet written; it changes the same merge step, so write it after this spec.
