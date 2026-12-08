---
work_item: 20261208-1953-loom-retro-skill
created: 2026-12-08T19:53:00+07:00
---

# Interview: loom retro skill

Source record: `docs/handoff/20261208-1947-loom-retro-idea.md`. The idea: a skill (working name `retro`)
that re-checks a whole project, and judges whether a large change of stack is worth its risk and cost,
especially early in a project's life. Each judgment is written as a research record. The skill advises;
it does not change the stack.

## Facts

| Fact | State | Source |
|---|---|---|
| The source record was untracked in fivehearts and is moved here unchanged | verified | hash matched before the fivehearts copy was removed |
| fivehearts HEAD is `ff90f0e`, with 19 tracked `.rs` files and no `package.json` or `tsconfig.json` | verified | `git rev-parse`, `git ls-files '*.rs'`, file tests in `G:\NakornCode\git\fivehearts` |
| fivehearts pins loom at `d028194cd2cdff98d96442547b1694363961fd53` | verified | `skills-lock.json` in fivehearts |
| fivehearts has 4 untracked research records in `docs/research/`, not the 3 the handoff names; `20261208-1951-view-counts-on-pages.md` came after the handoff | verified | `git status --short` in fivehearts |
| A pack skill carries the `loom-` prefix, and `loom-init` installs the pack's skills into each repository | verified | `docs/decisions/20261206-0926-prefixed-pack-skills-live-in-the-repository.md` lines 11-25; `skills/loom-init/SKILL.md` lines 87-100 |
| loom installs only Markdown: no script, hook, CI check or generated file, and such an addition needs a new decision | verified | `docs/decisions/20261208-0926-loom-installs-only-markdown.md` lines 13-16, 45-46 |
| Every skill ends with one recommended command and at most two alternatives | verified | `docs/decisions/20261205-1546-recommend-commands-and-start-no-interview.md` lines 13-14 |
| A choice at 75 percent certainty or more is decided with source `assistant`; a less certain one is asked in a chat round when an interview runs | verified | `docs/decisions/20261205-1545-delegate-open-choices-when-the-interview-is-skipped.md` lines 13-19 |
| The roadmap is optional, and no skill may require it | verified | `docs/decisions/20261203-1008-roadmap-as-optional-notebook.md` lines 13, 21 |
| `loom-research` saves `docs/research/<YYYYMMDD-HHmm-slug>.md` with findings marked `verified` or `unverified` | verified | `skills/loom-research/SKILL.md` lines 24-27 |
| `loom-research` has no rule on what an outside query may contain; the handoff says it does, and that is wrong | verified | search of `skills/loom-research` for `quer`, `outside`, `personal`, `private`, `project name`: no match |
| `loom-guide` picks its suggestion from repository state through a table | verified | `skills/loom-guide/SKILL.md` lines 16-34 |
| `docs/ROADMAP.md` has no row for this topic; the highest id is R38 | verified | `docs/ROADMAP.md` lines 5, 9-19 |

## Rounds

### Round 1

**Q1 - Ship the retro skill as a pack skill named `loom-retro`, installed in every loom repository?**

The idea arose in fivehearts, and the owner wants a skill that re-checks a project as a whole. Decision
`20261206-0926` requires the `loom-` prefix for any pack skill, so the working name `retro` would become
`loom-retro` if shipped, and `loom-init` would install it into every repository as a 15th skill.
Choose whether to ship it to every repository or keep it to the loom repository alone.

- **A:** Ship as the pack skill `loom-retro`, installed in every repository.
  - Purpose: any repository that uses loom can run it on its own code.
  - Pros: fits the prefix and install rules already in force; covers the fivehearts case.
  - Cons / risk: every repository receives one more skill; the `loom-init` list and CHANGELOG change.
- **B:** Keep it in the loom repository only, for loom's own maintainers.
  - Purpose: judge loom's own stack and specs, with nothing installed elsewhere.
  - Pros: no install change; no skill reaches other repositories.
  - Cons / risk: it does not cover the case that prompted the idea, a plain-JavaScript userscript repository.
- **C:** No new skill; add a whole-project mode to `loom-review`.
  - Purpose: reuse review's reading of specs and decisions.
  - Pros: no new skill name and no new install.
  - Cons / risk: `loom-review` checks finished work against a spec; a stack judgment has other inputs and outputs and would blur that job.

➡️ **Recommend: A.** The prefix and install rules already say how a shipped skill is named and delivered,
so A needs no new rule. B leaves out the case that prompted the idea, and C mixes a stack judgment into a
review of finished work. A gives up the owner's control over one more skill in every repository.

**Q2 - Let the skill write only its own research records, with no roadmap row and no decision record?**

The handoff says the skill advises and the owner decides. Decision `20261208-0926` limits skills to loom's
own places, and decision `20261203-1008` makes the roadmap optional. Choose whether the skill writes only
research records (one per judgment, under `docs/research/`) or also a roadmap row or a draft decision.

- **A:** Write only research records; the owner adds any roadmap row or decision by hand.
  - Purpose: the skill advises and records its evidence, nothing more.
  - Pros: keeps "advises, does not decide" true; needs no change to the roadmap or decision rules.
  - Cons / risk: the owner copies a recommendation into the roadmap by hand.
- **B:** Write research records and may add a roadmap row with Work `none` for a change it advises.
  - Purpose: a suggested change appears where the owner plans.
  - Pros: fewer hand steps.
  - Cons / risk: a row reads like a plan the owner chose, though the owner did not choose it.
- **C:** Write research records and draft a decision record for a stack change it advises.
  - Purpose: a proposed change is ready to accept as a decision.
  - Pros: accept or reject in one place.
  - Cons / risk: a decision record binds later work once in force, so an advisor's draft could bind before the owner decides, the risk the handoff names.

➡️ **Recommend: A.** The handoff's own risk is advice read as a decision; A keeps the only written output as
evidence. It gives up the convenience of B, which can be added later by a new decision if the owner wants it.

**Q3 - Should the whole-project re-check read the code and tests, or only the decisions and specs?**

The handoff asks for a re-check against earlier decisions and specs. The fivehearts case rests on code facts
such as the missing `package.json`, which a read of the written record alone would not show. Reading the
code costs more context on a Pro plan. The handoff uses "project" for the repository and for loom alike;
this question treats it as the repository where the skill runs. Choose whether the re-check reads the code
too, or stays with the written record.

- **A:** Code, tests, decision records and work item specs are all in scope; the code reading is delegated to Explore agents.
  - Purpose: judge the stack from what the repository holds, checked against its earlier choices.
  - Pros: covers both parts of the handoff's test; matches how the fivehearts facts were found.
  - Cons / risk: more reading, so each run costs more.
- **B:** Decision records and work item specs only.
  - Purpose: check the project against the choices it has already made.
  - Pros: cheap; no code reading.
  - Cons / risk: a stack judged on paper can miss what the code does.
- **C:** Code and tests only, with no decision or spec reading.
  - Purpose: judge the stack from its present state.
  - Pros: the cheapest route to the stack facts.
  - Cons / risk: it ignores the decisions a stack change would contradict, which the handoff requires.

➡️ **Recommend: A.** The owner's own test is "checks against earlier decisions and specs", and a stack
judgment needs the code, so only the full set answers both parts. It gives up the cost of each run; the
delegation to Explore agents limits that cost.

### Answers

The owner answered "all recommended": Q1 = A, Q2 = A, Q3 = A.

Correction to Q1's text: "a 15th skill" counts the pack's skill folders under `skills/`, which hold 14 today
and would hold 15 with `loom-retro`. `loom-init` installs 13 today and would install 14.

### Round 2

Settled decisions:

- D1 (Q1, round 1): A - ship the retro skill as the pack skill `loom-retro`, installed in every repository.
- D2 (Q2, round 1): A - write only research records; the owner adds any roadmap row or decision by hand.
- D3 (Q3, round 1): A - read code, tests, decision records and specs; the code reading is delegated to Explore agents.

Legend: A, B and C are the options under each of Q4 to Q7, which continue round 1's numbering. The
threshold for judging a stack change waits for round 3, after the term in Q7 is settled.

**Q4 - Does the skill run only when the owner runs it, or also when `loom-guide` suggests it?**

The owner's aim is the early stage, when parts of a stack can still change. `loom-guide` picks one
suggestion from a state table (`skills/loom-guide/SKILL.md` lines 16-34), and decision `20261205-1546`
requires every skill to end with one recommended command. Choose whether the skill runs by hand only, or
whether `loom-guide` also suggests it at a chosen point.

- **A:** By hand only; the owner runs it when they choose.
  - Purpose: keep the first version small and leave `loom-guide` unchanged.
  - Pros: no change to `loom-guide`; the owner decides when a judgment is made.
  - Cons / risk: the owner may run it too late, after the stack is already set.
- **B:** By hand, and `loom-guide` suggests it once in a repository with no spec yet.
  - Purpose: give the early stage a judgment before the first spec.
  - Pros: matches the owner's stated aim.
  - Cons / risk: adds a row to `loom-guide`'s state table, which has its own order of priority.
- **C:** By hand, and `loom-guide` suggests it before each release.
  - Purpose: check the stack before a version is cut.
  - Pros: a fixed point that the release flow already has.
  - Cons / risk: a release comes late for the early-stage judgment the owner wants, and it ties the skill to `loom-release`.

➡️ **Recommend: A.** The first version should show its advice before `loom-guide` suggests it, and
changing the state table is a separate decision. A gives up early timing, which the owner can cover by
running the skill at the start of a project; B can follow as a new decision.

**Q5 - What does the skill do in a project with no work item, spec or decision yet?**

A project with nothing recorded is the early stage the owner cares about. With no decisions or specs to
check against, the re-check reads only the code, as Q3 allows. Choose whether the skill stops, or judges
from the code and lists the decisions the owner should record first.

- **A:** Judge from the code alone and mark every judgment as thin evidence.
  - Purpose: give an early judgment without waiting for records.
  - Pros: useful at once in a new project.
  - Cons / risk: the judgment rests on code alone, and the owner may read it as firmer than it is.
- **B:** Stop and report that nothing is recorded to check against.
  - Purpose: avoid a judgment without a record behind it.
  - Pros: no thin judgments are written.
  - Cons / risk: the skill gives nothing in the stage where the owner most wants advice.
- **C:** Judge from the code and list the decisions the owner should record first.
  - Purpose: give the early judgment and show what is missing.
  - Pros: the judgment is marked thin, and the list tells the owner what to write next.
  - Cons / risk: the list adds length to the record, and the owner must act on it to get firmer evidence.

➡️ **Recommend: C.** It gives the early judgment the owner wants, and the list makes the thin evidence
visible and says what to write next. It gives up brevity; A omits the list, and B gives nothing.

**Q6 - Does one run write one research record per stack judgment, or one record for the whole run?**

The handoff says each judgment is written as a research record. `loom-research` saves one question per
record (`docs/research/<YYYYMMDD-HHmm-slug>.md`), and its front matter has `status` and `superseded_by`,
so one record can be replaced without touching the others. Choose one record per judgment, or one record
holding all the judgments of a run.

- **A:** One research record per stack judgment, one for each candidate change.
  - Purpose: each judgment can be checked, cited or superseded on its own.
  - Pros: matches `loom-research`'s one-question shape; a later decision can cite one record.
  - Cons / risk: a run with many candidates writes many files.
- **B:** One record per run, with one section per candidate.
  - Purpose: give one file to read after a run.
  - Pros: fewer files.
  - Cons / risk: replacing one judgment means editing the whole run's record.
- **C:** No file; the judgments appear in chat only.
  - Purpose: keep no files at all.
  - Pros: nothing is written to the repository.
  - Cons / risk: breaks the handoff's rule that each judgment is recorded, and the owner cannot cite it later.

➡️ **Recommend: A.** A judgment changes at its own pace, so it earns its own record and status. B ties
judgments that change at different times together. C loses the evidence. A gives up the file count.

**Q7 - Which changes count as a stack change that the skill judges?**

The owner's examples are JavaScript to TypeScript, Python to Rust or Go, React to SolidJS or SvelteKit,
Express to Fastify or Hono, and Electron to Tauri or a native UI. The term "stack change" needs one
meaning before the first judgment, so the skill and its records use the same words. Choose which changes
the skill judges.

- **A:** Only a change of the language, the runtime or the main framework the app is built on, as in the examples.
  - Purpose: judge big, costly changes, where a research record pays off.
  - Pros: fewer judgments; each one is worth its research.
  - Cons / risk: a library change inside one framework is never judged.
- **B:** Any change of a major dependency, such as a library, bundler or test runner.
  - Purpose: cover tooling as well as the main stack.
  - Pros: catches tooling changes too.
  - Cons / risk: many judgments, most of them small, each with its own research cost.
- **C:** Only a change of the programming language.
  - Purpose: the narrowest case.
  - Pros: simple, and checkable from the code.
  - Cons / risk: leaves out the framework and runtime changes the owner named, such as React to SolidJS and Electron to Tauri.

➡️ **Recommend: A.** It matches the owner's examples and keeps judgments to changes where a research record
pays off. C drops examples the owner gave, and B spreads the cost over many small judgments. A gives up
tooling changes, which a later decision can add.

### Answers (round 2)

The owner has not answered round 2. The loom-autopilot run decided Q4 to Q7 with the recommendations, and
the threshold for judging a stack change, which no round asked. These are decisions D4 to D8 of the spec,
with source `assistant` or `proposed by assistant`: Q4 A (proposed), Q5 C, Q6 A, Q7 A, threshold D8. The
owner can change any of them through the review of proposed decisions.

## Decisions

| # | Question | Chosen | Round |
|---|---|---|---|
| D1 | Q1: ship the retro skill as the pack skill `loom-retro` | A: ship to every repository | 1 |
| D2 | Q2: what the skill may write | A: research records only; roadmap rows and decisions by hand | 1 |
| D3 | Q3: what the re-check reads | A: code, tests, decision records and specs; code reading via Explore agents | 1 |
