---
work_item: 20261203-2047-roadmap-autopilot
created: 2026-12-03T20:48:26+07:00
---

# Interview: Roadmap autopilot (a skill that runs several roadmap items without a human interview)

Goal from the user: after the long-term roadmap is set, pick several roadmap items and let the AI write
each spec and implement it, with no interview round per item. Open question: how it is named, how far
the AI decides alone, how it ends each item, how it keeps going without filling one context, and when
it stops.

## Facts

| Fact | State | Source |
|---|---|---|
| `loom-spec-and-implement` already writes the spec and runs the implementation for one work item, in one run. | verified | .claude/skills/loom-spec-and-implement/SKILL.md:9-22 |
| That skill stops for an undecided question, a blocked task, an out-of-scope change, an unsafe merge, and before any push or pull request. | verified | .claude/skills/loom-spec-and-implement/SKILL.md:24-33 |
| A choice the AI makes itself is recorded as `proposed` and does not stop the run. | verified | .claude/skills/loom-spec-and-implement/SKILL.md:35 |
| `loom-roadmap` Start one says "Do not move on to another item". | verified | .claude/skills/loom-roadmap/SKILL.md:66 |
| `loom-roadmap` Next recommends and changes nothing. | verified | .claude/skills/loom-roadmap/SKILL.md:47 |
| Being asked to work an item counts as approval for it. | verified | .claude/skills/loom-implement/SKILL.md:18 |
| Work runs in one checkout, one task at a time. | verified | .claude/skills/loom-implement/SKILL.md:11 |
| The `finish` value in `.loom/config.json` is `branch` or `merge`. `merge` has safety rules; the review `base` must equal the default branch tip. | verified | .claude/skills/loom-implement/SKILL.md:74-76, 88-117 |
| Roadmap item R5 was proposed as a mode of `loom-roadmap`, not a tenth skill. | verified | docs/ROADMAP.md:39 |
| The interview skill says decisions belong to the user. | verified | .claude/skills/loom-interview/SKILL.md, section "Facts first" |
| Claude Code has `/goal <condition>`: after each turn a small fast model judges the condition, and another turn starts while it is unmet. A goal is set by the user, typed as `/goal` or `claude -p "/goal ..."`. It ends when met, judged impossible, on an error, or on `/goal clear`. | verified | https://code.claude.com/docs/en/goal (researcher, round 2) |
| The model can set a goal itself. | unverified | The docs describe only user-typed goals. |
| A goal survives auto-compaction. | unverified | The compaction table in https://code.claude.com/docs/en/context-window does not list it. |
| The goal judge reads the conversation, not the repository. A condition must be met by output shown in the run. | verified (by reading the goal doc's mechanism; exact wording not quoted) | https://code.claude.com/docs/en/goal |
| Subagents may spawn subagents, up to three levels by default (`CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH`). The user's global rules still forbid nesting unless asked. | verified | https://code.claude.com/docs/en/sub-agents; user's CLAUDE.md |
| Subagents start with a fresh context; only a summary of their report returns to the parent. | verified | https://code.claude.com/docs/en/sub-agents |
| Auto-compaction keeps requests and key snippets, may lose early detailed instructions, and re-reads CLAUDE.md, the plan and up to five recently touched files. Persistent rules belong in CLAUDE.md. Repeated refills can stop it with a thrashing error. | verified | https://code.claude.com/docs/en/how-claude-code-works; https://code.claude.com/docs/en/context-window |
| `proposed` rows already come from `loom-implement` (step 3.2) and `loom-spec-and-implement` (line 35), not only from autopilot. | verified | .claude/skills/loom-implement/SKILL.md:55-57; .claude/skills/loom-spec-and-implement/SKILL.md:35 |
| AGENTS.md requires asking before a push, a pull request or a remote creation. | verified | AGENTS.md, Rules section |
| Exact auto-compaction thresholds per model. | unverified | Only a search snippet, not read. Settle by reading the default auto-compact section of https://code.claude.com/docs/en/model-config. |
| How much context one item's spec and implementation uses end to end. | unverified | Not measured. Settle by running one small item and reading its usage. |

## Rounds

### Round 1

Frontier: Q1 to Q5. Q6 (when the run stops) waits for Q2 and Q5, because the stop rules depend on how
items are chosen and how each run is kept going.

**Q1** - **Make it a new skill named `loom-autopilot`, not a mode of `loom-roadmap`?**

The name and location of the new behaviour depend on this. `loom-roadmap` tells the human to decide and
forbids moving on to a second item, while the new skill would decide alone and loop over several items.
That is a different level of autonomy, so it should not share a skill with the human-led flow.

- **A:** New skill `loom-autopilot`. Keeps `loom-roadmap` strictly human-led.
  - Purpose: one place for the unattended loop.
  - Pros: clear boundary; the human flow stays unchanged.
  - Cons / risk: one more skill to maintain.
- **B:** A mode of `loom-roadmap`, for example `loom-roadmap run`.
  - Pros: no new skill.
  - Cons / risk: `loom-roadmap` then holds both human and AI rules.

Recommend: A - the autonomy differs, and R5 showed a mode is right only when the behaviour stays the same.

**Q2** - **Does each run take a named list of roadmap rows?**

A run needs a clear scope before it starts, or cost and what gets built are unknown. Ready means the row's
`Work` is `none`, not `deferred` or `dropped`.

- **A:** Named ids, for example `loom-autopilot R3 R7`, run in the given order.
  - Purpose: the user picks exactly what runs.
  - Pros: bounded cost; no surprise item.
  - Cons / risk: the user must list ids.
- **B:** The next N ready rows from the top of the roadmap.
  - Pros: short to start.
  - Cons / risk: N is a guess; rows may be unrelated.
- **C:** Every ready row.
  - Pros: fully lazy.
  - Cons / risk: unbounded run.

Recommend: A - explicit scope keeps the run bounded; B or C can come later once the first runs are checked.

**Q3** - **When a question is undecided, does the AI decide it and record it as `proposed`?**

Today an undecided question stops the run. This choice decides whether the autopilot can run unattended,
and which questions still need a person. The user's global instructions list auth, data handling,
migrations and payments as risky changes.

- **A:** Decide every undecided question, mark it `proposed`, and continue. Stop only on the existing stop list.
  - Pros: fully unattended.
  - Cons / risk: a wrong choice on auth or data is merged unseen.
- **B:** Decide low-risk questions (naming, wording, internal structure). Stop on risky ones (auth, data handling, migrations, payments, publishing, external services).
  - Pros: unattended for most work; a human gate where a mistake is costly.
  - Cons / risk: the risk list must be kept up to date.
- **C:** Keep asking the human, as `loom-spec-and-implement` does now.
  - Pros: safest.
  - Cons / risk: no saving over the current flow.

Recommend: B - it keeps the autonomy the user asked for and keeps a person on the risky paths.

**Q4** - **When an item's review passes, how does it end before the next item starts?**

This depends on the `finish` setting. The review `base` must equal the default branch tip, so items that
stack on each other's branches would break the current review rule.

- **A:** Merge each item into the default branch, fast-forward only, using the existing `merge` safety rules before the next item starts.
  - Pros: each item builds on the last; no new merge rules.
  - Cons / risk: AI choices reach the main branch unseen. Undo with `git revert`.
- **B:** Keep each item on its own `loom/<id>` branch, stacked on the previous one; merge all at the end after the user reads the report.
  - Pros: the user reviews before anything reaches main.
  - Cons / risk: the review `base` rule must change first.
- **C:** Each item branches from the default branch, with no stacking.
  - Pros: simple.
  - Cons / risk: later items cannot see earlier work.

Recommend: A - it reuses the existing safe `merge` path, and the final report lists every `proposed` choice for review after the fact.

**Q5** - **How does the run keep going across many items without filling one context?**

The lead only selects items and reads the repository state. Each item's spec and implementation runs with
its own context. Repository state (roadmap status, work item status) survives a reset. A harness `goal`
feature, if it exists, would only keep a session running; it would not limit context size.

- **A:** One long run in this session; the lead works through the items in order.
  - Pros: simplest.
  - Cons / risk: context grows with every item; context rot.
- **B:** The lead keeps only selection and the run's status in the repository. Each item's spec and implementation runs in a fresh session started with `start_session`.
  - Pros: each item gets a clean context; state lives in files.
  - Cons / risk: `start_session` running unattended is unverified; items run one at a time in the same checkout.
- **C:** The human pastes a generated prompt into a new session for each item.
  - Pros: no tooling risk.
  - Cons / risk: the human stays in the loop for every item.
- **D:** Scheduled runs with `CronCreate` or `ScheduleWakeup`, at fixed intervals.
  - Pros: no human trigger.
  - Cons / risk: timing does not follow item length; runs may overlap.

Recommend: B - a fresh context per item is the only option that limits context size; test `start_session` on one item before relying on it.

### Round 1 answers

The user answered in Thai; translated here.

- **Q1 - A:** new skill `loom-autopilot`.
- **Q2 - A:** named row ids. The user must name the rows. When the target is unclear, the skill asks what to run and recommends a sequence. It never picks rows by itself.
- **Q3 - A, with a severity gate:** the AI decides undecided questions that are not severe, and records each as `proposed`. Every such question goes to a separate open-questions record that is easy to find and can be reviewed at any time. What "severe" covers is not yet defined (see round 2).
- **Q4 - A:** each item is merged into the default branch, fast-forward only, under the existing `merge` safety rules before the next item starts.
- **Q5 - run to completion:** the run continues until the chosen items are done. The user asks for a harness goal to keep it running (unverified, see facts). Subagent use is guided. Auto-compaction is accepted. The user accepts that context can drift in a long run, and asks for the run pattern to be planned before the first real run. The user asks to confirm the list of risks the autopilot may cause before any real run.

---

## Decisions

| # | Question | Chosen | Round |
|---|---|---|---|
| D1 | Q1 - shape | A: new skill `loom-autopilot`; `loom-roadmap` stays human-led | 1 |
| D2 | Q2 - scope | A: named row ids, run in the given order; ask when unclear | 1 |
| D3 | Q3 - undecided questions | A, revised in round 2: decide every undecided question as `proposed`, with no severity gate | 1 |
| D4 | Q4 - end of each item | A: fast-forward merge per item under the existing `merge` rules | 1 |
| D5 | Q5 - run control | Run to completion; harness goal; guided subagents; auto-compaction accepted; risk list to confirm first | 1 |

### Round 2

#### Answers (user, Thai, translated)

- **Q6 and Q7 superseded:** no run stops for a decision. The AI decides everything, picks the best option for the goal, and marks it `proposed`. The user can review and change it later.
- **Q8: A.** Same session, auto-compaction on, subagents only at task level.
- **Q9: A.** One open-questions file per work item.
- **Q10: name to be chosen.** The user asked whether the queue only comes from autopilot. Fact: `loom-implement` (step 3.2) and `loom-spec-and-implement` (line 35) already record `proposed` rows, so the queue is not autopilot-only. The user asked for names that say what the skill does.
- **Q11: A,** plus: the run never stops for decisions, so the user must be able to revisit and revert decisions afterwards.
- **Q12:** not answered.
- **Q13 (new):** should the hard stops that AGENTS.md requires (before push, pull request or remote creation; unsafe merge) stay, although the user asked for no stops? Not yet answered.

#### Questions

Settled: D1 to D5. Codes used here: Q6 severity gate, Q7 severe question handling, Q8 run mechanism,
Q9 open-questions location, Q10 resolve skill, Q11 risk list.

**Q6 - What counts as severe, so the AI must not decide alone?**
- A: auth, data handling or storage, migrations, payments, publishing or push, external services, a public interface or breaking change. Everything else is non-severe. Purpose: a fixed list the AI checks.
- B: security and data loss only. Narrower; more decisions go unattended.
- C: judged per item by the spec. Flexible; the AI judges its own risk.
- Recommend: A. The list matches the user's global risky-change list plus public interfaces.

**Q7 - When a severe question appears, what does the run do?**
- A: stop the run and ask the user. Purpose: no later item builds on an unchecked choice.
- B: park that item, record it, and continue with the other chosen rows.
- Recommend: A. `docs/ROADMAP.md` has no dependency field, so the run cannot tell which later items depend on the parked one.

**Q8 - Who runs each item's spec and implementation?**
- A: the same session, auto-compaction on. Task-level subagents (`loom-implementer`, `loom-reviewer`) do the implement and review steps. Verified workable today. Context grows with each item.
- B: a fresh session per item, started by the lead with `start_session`. Clean context per item. Running unattended is unverified.
- C: one subagent per item. Blocked: the item's task-level subagents would be nested subagents, and the user's global rules forbid nesting unless asked.
- Recommend: A, with the trial in Q11 checking context drift. Move to B only if the trial shows drift.

**Q9 - Where do open questions live?**
- A: one file per work item, `docs/work/<id>/questions.md`, read by the resolve skill across all items. No layout change; the folder is already in the layout.
- B: one central file `docs/QUESTIONS.md`. Needs a line in `.loom/allow`, added with the user's agreement.
- C: rows in the work item's decision table, source `proposed`, with no separate file.
- Recommend: A.

**Q10 - Name of the separate skill that reviews `proposed` decisions** (separate skill: settled in round 2)
- Revised options: A `loom-review-proposed`; B `loom-proposed-decisions`; C `loom-revisit-decisions`; D `loom-autopilot-review` (misleading: manual runs also make `proposed` rows).
- Recommend: A.

Original round 2 wording:
- A: a new skill `loom-resolve`, listing open questions across work items, with a "resolve all" option.
- B: a step inside `loom-interview`, reusing its rounds.
- C: a step inside `loom-autopilot`.
- Recommend: A. The queue is written by autopilot and cleared by a person in one pass; interview rounds are heavier. Note: R5 kept the skill count down; this makes eleven with autopilot.

**Q11 - Confirm the risk list and its mitigations before the first real run.**
Risks:
1. Wrong AI choice reaches main under `merge`. Mitigation: severity gate (Q6), open-questions list (Q9), per-item `git revert`.
2. Context drift over a long run, including auto-compaction losing early instructions or thrashing. Mitigation: run rules live in CLAUDE.md or the work item, not only in the first prompt; the work item status is the only record; the lead checks it after each item; trial with two small items first.
3. Runaway time or usage on a Pro plan. Mitigation: named row ids only (D2); a cap on items per run; blocked after two failed attempts (existing rule).
4. A later item builds on an earlier wrong choice. Mitigation: severity gate and stop (Q7).
5. Goal keeps the session going after a block. Mitigation: the goal condition names the stop states (all named rows done, or any row blocked or severe), and the run prints that status each turn so the judge can read it (Q12).
6. A task is marked done without evidence. Mitigation: existing evidence rule (printed output only).
7. Edits outside a task's `owns`, or uncommitted user work. Mitigation: existing stop rules.
8. Push, pull request or publish happens unattended. Mitigation: kept out of autopilot; the existing rule asks before push and pull request.
- A: confirm all eight risks and mitigations as listed.
- B: confirm with changes (name them).
- Recommend: A.

**Q12 - Who sets the goal for a run?** (new from the research: the model cannot be confirmed to set a goal itself)
- A: the user types `/goal <condition>` with the condition that autopilot prints for the chosen rows. Verified mechanism; one extra keystroke.
- B: autopilot sets the goal itself. Unverified; not documented.
- Recommend: A. Also: the Q8 path needs no goal to work; the goal only keeps the lead going between items.

**Q13 - Keep the hard stops that AGENTS.md requires, although the run never stops for decisions?**
- Stops kept: before any push, pull request or remote creation (AGENTS.md: "Ask the user before pushing, creating a remote repository, or opening a pull request"), and when a merge is not safe (loom-implement step 5).
- A: keep these stops. The repository rule wins over the run's no-stop preference.
- B: remove them for the run. Needs an AGENTS.md change first.
- Recommend: A.

### Round 2 decisions

| # | Question | Chosen | Round |
|---|---|---|---|
| D6 | Q6, Q7 - severity and stops | Superseded: no run stops for a decision. The AI decides, picks the best option, and marks it `proposed`; the user revisits later | 2 |
| D7 | Q8 - run mechanism | A: same session, auto-compaction on, subagents only at task level | 2 |
| D8 | Q9 - open-questions location | A: `docs/work/<id>/questions.md`, one file per work item | 2 |
| D9 | Q10 - review skill name | A: `loom-review-proposed` | 2 |
| D10 | Q11 - risk list | A: confirmed, plus: every decision can be revisited and reverted after the run | 2 |
| D11 | Q12 - who sets the goal | A: the user types `/goal <condition>`; autopilot prints the status the condition names | 2 |
| D12 | Q13 - hard stops | A: keep the stops before push, pull request, remote creation, and an unsafe merge | 2 |

## Summary

- **Decisions:** D1 to D12 above.
- **Plan:** (1) write the spec for `loom-autopilot` and `loom-review-proposed`, which edits the sources in `skills/` and runs `node scripts/sync-skills.mjs`; (2) implement both skills; (3) trial the run on two small roadmap rows with `/goal`, checking context drift and the `proposed` trail; (4) only then run a real batch.
- **Out of scope / open items:**
  - Q9 and the existing `proposed` rows: `loom-implement` and `loom-spec-and-implement` already record `proposed` rows in the spec's decision table. The spec phase must decide whether `questions.md` duplicates that table or indexes it. Proposed: keep the table as the record and let `questions.md` list the rows that need review.
  - No roadmap row tracks this topic yet. Add one with a new id if it should appear in `docs/ROADMAP.md`.
  - Unverified: whether the model can set a goal (Q12 avoids it), whether a goal survives auto-compaction, the auto-compact thresholds, and how much context one item uses.
- **Risk and undo:** a `proposed` choice that reached the default branch is undone with `git revert` for one item or for a run of stacked items. Chained items make a later revert harder, so the run report must list the commit order. Push, pull request and remote creation are never done by the run (Q13).
