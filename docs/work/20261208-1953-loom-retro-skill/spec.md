---
id: 20261208-1953-loom-retro-skill
status: done
created: 2026-12-08T20:06:00+07:00
kind: feature
---

# loom-retro: re-check a project and advise on large stack changes

## Problem

A project fixes its stack early, and nothing in loom re-checks the whole project against the decisions it
has already made. A large change of stack can still be cheap in the early stage, yet nobody sees it in
time, and the same change judged later costs more.

## Decisions

| # | Decision | Why | Source |
|---|---|---|---|
| D1 | Ship the retro skill as the pack skill `loom-retro`, installed in every repository by `loom-init`. | The prefix and install rules already say how a shipped skill is named and delivered; the case that prompted the idea is a repository outside loom. | Interview of this work item, round 1, Q1: the owner's words "all recommended", 2026-12-08. |
| D2 | The skill writes only its research records; a roadmap row, a decision or a spec is added by hand. | The skill advises and the owner decides, and a draft decision could bind before the owner decides. | Interview round 1, Q2: the owner's words "all recommended", 2026-12-08; decision record 20261208-2010-retro-advises-through-research-records. |
| D3 | The re-check reads the code, the tests, the decision records and the work item specs, and sub-agents do the code reading. | A stack judgment needs the code, and the owner's test is a check against earlier decisions and specs. | Interview round 1, Q3: the owner's words "all recommended", 2026-12-08. |
| D4 | The skill runs by hand only. The loom guide offers it as an alternative in its Next step once the repository holds decisions or specs, and never as the recommended command. | The skill writes only research records and changes nothing else, so a suggestion carries little risk; it stays an alternative so that the guide does not push a first run, and the owner still starts it by hand. | changed by the user, 2026-12-09: the owner asked for the guide to suggest the skill. |
| D5 | With no decision or spec recorded, the skill judges from the code alone, marks the judgment as thin evidence, and lists the decisions the owner should record first. | The early stage is when the advice matters most, and the list shows what would make it firmer. | assistant: interview Q5, recommendation C, decided by the run. |
| D6 | One research record per stack judgment, saved through the research skill. | A judgment changes at its own pace, and its record can be replaced on its own. | assistant: interview Q6, recommendation A, decided by the run. |
| D7 | A stack change is a change of the language, the runtime or the main framework the application is built on; a library or tooling change inside one framework is not one. | It matches the owner's examples and keeps judgments to changes worth a research record. | assistant: interview Q7, recommendation A, decided by the run. |
| D8 | A verdict needs every decisive claim verified; otherwise the record says "not judged" and names what would settle the claim. | The handoff's own risk is advice read as a decision, and a verdict on an unverified claim is that harm. | assistant: the threshold was not asked in any round; decided by the run. |
| D9 | Outside queries carry no project or personal names. | The handoff assumed the research skill has this rule; it does not, so the new skill states it. | Handoff 20261208-1947-loom-retro-idea, Risks. |
| D10 | The managed block names the skill in its routing table, and its block number rises by one in the template and in the instruction file. | The repository check requires every pack skill to be named in the block, and a changed block takes a new number so that `loom-init` installs it. The autopilot rule forbids changing the block, so task 04 waited for the owner's yes. | The managed-block check of the repository's skill tests, and decision 20261208-0950-loom-init-never-downgrades; the owner's yes was given in chat on 2026-12-09 and is recorded as the Consent line of R39 in the roadmap. |

Withdrawn: a skill kept only in the loom repository; a whole-project mode of the review skill; a roadmap
row or a draft decision written by the skill; a reading of the decisions and specs alone, or of the code
alone; a skill run on a schedule or suggested by the guide; no file output; a stack change limited to
languages, or one that includes every dependency.

## Acceptance

- [x] The skill `loom-retro` has its instruction file, with the frontmatter of the other pack skills and
  the steps of decisions D3 to D9; proof: `node --test tests/skills.test.mjs` passes.
- [x] `loom-init` installs `loom-retro`: both install commands name it, and the README skills table has
  its row; proof: `node --test tests/retro.test.mjs` and `node --test tests/order-flow.test.mjs` pass.
- [x] The decision of D2 is a decision record with the id 20261208-2010-retro-advises-through-research-records
  and this work item in its frontmatter; proof: the record is in the item's commits.
- [x] The changelog names `loom-retro` under Unreleased; proof: `node --test tests/changelog.test.mjs` passes.
- [x] Running the sync script makes the copies of the skill for both harnesses, equal to its source, and
  the full suite `node --test tests/*.test.mjs` passes; proof: the tester's totals, 168 pass and 0 fail.
- [x] The review verdict is `pass`.

## Out of scope

- A version number, a tag or a release; the release skill owns them.
- Any change to the loom guide.
- The read-only report script of R38.
- A judgment of any repository other than loom: the skill is written here and not run on another project.
- Any script, hook or generated file in a repository that loom sets up.

## Technical shape

The new source is one instruction file for the skill, in the style of the research skill. The skill
reads the project in the order its steps give, and writes only research records through the research
skill, one per judgment. The install commands of `loom-init` and the sync script carry it the same way
as the other skills. Its tests go in one new test file.

## Risks and unverified facts

- The handoff says the research skill already forbids project and personal names in outside queries; a
  search of that skill found no such rule. Decision D9 adds the rule to the new skill instead.
- The handoff's claims about speed, developer experience and fewer type errors are not verified here.
  The skill itself must research each claim for each judgment.
- The fivehearts facts in the handoff were checked on 2026-12-08 at commit ff90f0e. They are context, and
  no acceptance item depends on them.
- No question is undecided. Decision D4 is `proposed` and waits for the owner's review. Decision D10 waits
  for the owner's yes, which task 04 needs, because the autopilot rule forbids changing the loom block.

## Provenance

- Interview of this work item: round 1 answered by the owner; round 2 and the threshold decided by the run
  as D4 to D10.
- Handoff 20261208-1947-loom-retro-idea.
- Decisions in force: 20261206-0926-prefixed-pack-skills-live-in-the-repository,
  20261208-0926-loom-installs-only-markdown, 20261205-1546-recommend-commands-and-start-no-interview,
  20261205-1545-delegate-open-choices-when-the-interview-is-skipped, 20261203-1008-roadmap-as-optional-notebook.
