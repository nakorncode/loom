---
work_item: 20261203-1412-readme-and-credits
created: 2026-12-03T14:12:43+07:00
---

# Interview: README content and credits for adapted work

Roadmap item R6.

## Facts

| Fact | State | Source |
|---|---|---|
| The README covers purpose, install, checks, skill list, flow, development, design, credits and licence | verified | README.md |
| The README has one credit line naming mattpocock/skills (MIT) | verified | README.md:97 |
| The licence file names the adapted source and its copyright holder | verified | LICENSE |
| The upstream licence is MIT, copyright 2026 Matt Pocock | verified | `gh api repos/mattpocock/skills/contents/LICENSE` |
| Five skills carry the attribution line: handoff, implement, interview, research, spec | verified | search of `skills/*/SKILL.md` |
| No other source is marked as adapted; OpenSpec, apm and the skills CLI repository are listed as surveyed | verified | search of the repository; build work item spec, Provenance |
| Which upstream skill each loom skill was adapted from | unverified | only the interview format is recorded (build interview D10); the rest would need a text comparison |
| The publish task of the build work item also owns the README | verified | docs/work/20261203-0801-build-loom/tasks/07-release.md |
| Installing from GitHub works as the README states | unverified | the repository is not published yet; the publish task settles it |

## Rounds

### Round 1

**Q1. Keep the README a short quick start?** Decides how much the README explains, now that a landing
page is planned (R7).
- A: Quick start: what and why in a few lines, install, a first run, skill table, credits. Detail
  stays in linked documents.
- B: Full showcase with comparisons, a walkthrough and a question section.
- Recommendation: A.
- Answer: A.

**Q2. Show before and after as a text folder tree?** Decides how the README illustrates the effect.
- A: Two short text trees, scattered notes against loom's layout.
- B: An image or diagram file.
- C: No illustration.
- Recommendation: A.
- Answer: A.

**Q3. Credit adapted work per skill, with surveyed tools thanked apart?** Decides the shape of the
credits.
- A: A Credits section naming Matt Pocock and mattpocock/skills, listing the five adapted loom
  skills, and a separate line for tools that were surveyed.
- B: A plus the upstream skill each one came from, after comparing the texts.
- C: Keep the single line.
- Recommendation: A.
- Answer: A.

**Q4. Keep the README in English only?**
- A: English only.
- B: English plus a Thai `README.th.md`.
- Recommendation: A.
- Answer: A.

**Q5. Keep contribution guidance inside the README?** Decides what a visitor of the public repository
finds about taking part.
- A: A short Contributing section in the README and one test status badge.
- B: A separate `CONTRIBUTING.md`, issue templates and several badges.
- C: Neither.
- Recommendation: A.
- Answer: A.

## Decisions

| # | Question | Chosen | Round |
|---|---|---|---|
| D1 | README depth | A: a quick start with what and why, install, a first run, the skill table and credits | 1 |
| D2 | Before and after | A: two short text folder trees | 1 |
| D3 | Credits | A: name Matt Pocock and mattpocock/skills, list the five adapted skills, list surveyed tools apart | 1 |
| D4 | Language | A: English only | 1 |
| D5 | Contributing | A: a short Contributing section and one test status badge | 1 |
