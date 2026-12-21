---
id: 20261221-1315-code-quality-skills
created: 2026-12-21T13:15:00+07:00
work_item: none
status: current
superseded_by: none
---

# What do existing code-quality skills offer a loom skill that improves a codebase?

## Question

Which methods can one `loom-*` skill reuse to find, fix and re-check structural problems with little
supervision, and where do those methods disagree? The design of that skill (I3) waits on it.

## Answer

The methods exist, but they are spread over skills that gate on the owner, disagree on several rules, and
mostly review a diff instead of a whole codebase. None of them covers reusable exemplars: code made to be
removed, composed or copied. A loom skill should own the loop and the rules, reuse `loom-do` and
`loom-review` for carrying work out and checking it, and treat other skills as optional helpers.

## Findings

Read on 2026-12-21: installed skills from `~/.claude/skills`, external ones from each repository's default
branch. Only `SKILL.md` and the files named in the table were read, not the `references/` or `scripts/`
folders of external skills.

| Skill | Take | Leave | State | Source |
|---|---|---|---|---|
| codebase-design | deep modules, deletion test, seams, dependency categories, design it twice | - | verified | installed |
| improve-codebase-architecture | scope by recent churn, explorer with friction questions | HTML report, grilling; owner-started only | verified | installed |
| domain-modeling | glossary words name the modules | ADR folder layout | verified | installed |
| code-review | separate readers for rules and for the request; Fowler smells | issue tracker | verified | installed |
| diagnosing-bugs | a failing command before any theory | asking the user at each stall | verified | installed |
| tdd | test at seams, no tautological tests | seams confirmed by the user | verified | installed |
| grilling, to-spec, to-tickets | facts first; expand and contract for wide renames | approval gates, tracker | verified | installed |
| implement-spec | task graph, context pointers | parallel writers in worktrees | verified | installed |
| retro | turn a repeated finding into a check or a written rule | - | verified | installed |
| writing-for-agents | a user-started skill cannot be called by another skill | - | verified | installed |
| loom-do, loom-review, loom-autopilot | task loop, git rules, choices, two readers | - | verified | `skills/` |
| jscpd dry-refactoring | exact clones first, triage renamed and near clones | needs the sibling `jscpd` skill | verified | kucherenko/jscpd |
| jscpd codebase-refactoring | measure duplication, dead code, complexity; re-measure | - | verified | kucherenko/jscpd |
| finding-duplicate-functions | cluster functions by intent | its scripts, an Opus reader | verified | obra/superpowers-lab |
| thermo-nuclear review | restructure so that branches disappear | hard file-size line; owner-started only; no license | verified | cursor/plugins |
| code-simplification | behavior preserved, understand before removing | 50-line threshold | verified | addyosmani/agent-skills |
| code-review-and-quality | severity labels, mutation spot check | ask before deleting dead code | verified | addyosmani/agent-skills |
| performance-optimization | measure, keep or revert, attempt ledger | - | verified | addyosmani/agent-skills |
| api-and-interface-design | validate at boundaries, additive change | REST detail | verified | addyosmani/agent-skills |
| deprecation-and-migration | expand and contract, verify no consumer | announcements | verified | addyosmani/agent-skills |
| debugging-and-error-recovery | root cause, regression test | overlaps diagnosing-bugs | verified | addyosmani/agent-skills |
| refactoring-patterns | smell to named refactoring, revert on red | 10-line methods, scoring | verified | wondelai/skills |
| clean-code | naming and error rules | 4-6 line functions, scoring | verified | wondelai/skills |
| clean-architecture | dependency direction, acyclic components | layers everywhere | verified | wondelai/skills |
| improve-code-quality | safety net first, debt ledger, resumable phases | asks before every decision, needs nine skills | verified | wondelai/skills |
| systematic-debugging | three failed fixes means question the design | - | verified | obra/superpowers |
| subagent-driven-development | rulings instead of stalls, ledger, capped fix rounds | its scripts, most capable model | verified | obra/superpowers |
| requesting and receiving review, verification-before-completion | confirm a finding before fixing; evidence before claims | - | verified | obra/superpowers |
| golang-refactoring | risk tiers, tool-made renames, structure and behavior apart | sign-off per step | verified | samber/cc-skills-golang |
| golang-design-patterns | Go idioms when the project is Go | - | verified | samber/cc-skills-golang |
| `/simplify`, `/code-review`, `/security-review` | built into Claude Code | no file to read | unverified | harness skill list |
| `jscpd --health` and `--dead-code` work as its skills say | - | - | unverified | run it on a real project |

## Rules where they disagree, and the proposed ruling

| Question | Sides | Proposed ruling |
|---|---|---|
| function size | 4-6, under 10, under 20, 50 lines; deep modules warn against many small ones | no line limit; a number is a signal to read, the deletion test decides |
| duplication | extract at once; wait for the third copy | merge when the copies change for the same reason; an exemplar the owner wants is a reason |
| new seam | layers everywhere; only when something varies | add one when two adapters or a planned second consumer exist |
| dead code | ask first; delete | delete when unused is proven and nothing outside the repository can reach it |
| untested code | stop; user confirms seams | write characterization tests first and list the chosen seams |
| bug found while restructuring | fix now; pin and log | record it, fix it in its own commit |
| performance | improve while there | only with a measurement, and revert a change that shows none |

## Proposed design

One owner-started skill, `loom-improve`: `SKILL.md` with the loop, the signal table and the stop rules, and
`references/` for structure, duplication, safety net, performance, bugs and exemplars.

1. Baseline: clean tree, the project check passing, measurements.
2. Survey: parallel read-only agents, one per lens, returning `path:line` evidence.
3. Triage by the lead: confirm each finding, rank by churn and pain, tier by risk, write one work file.
4. Safety net for the blast radius.
5. Change one task at a time through `loom-do`, structure and behavior in separate commits.
6. Review through `loom-review`, one reader for behavior and one for structure.
7. Repeat until a round finds nothing above the bar, three rounds have run, or measurements stop improving.
8. Report, and record what was rejected so that a later run does not propose it again.

Exemplar tests, which no skill read here has:

- Remove: deleting the module breaks only its registration points.
- Add: a second feature of the same kind touches a known, short list of places.
- Copy: an agent without the conversation copies the exemplar and the check passes.

## Sources

- https://github.com/kucherenko/jscpd
- https://github.com/cursor/plugins
- https://github.com/addyosmani/agent-skills
- https://github.com/wondelai/skills
- https://github.com/obra/superpowers
- https://github.com/obra/superpowers-lab
- https://github.com/samber/cc-skills-golang
