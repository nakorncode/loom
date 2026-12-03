---
id: 02
status: done
blocked_by: []
owns: [skills/loom-autopilot]
verify: node -e "const s=require('fs').readFileSync('skills/loom-autopilot/SKILL.md','utf8');for(const w of ['loom-autopilot','proposed','Next step','questions.md','loom-implementer','loom-reviewer'])if(!s.includes(w))process.exit(1)"
---

# Write the loom-autopilot skill source

## Goal

The repository holds the source of a skill that runs named roadmap rows to the end without interview
rounds, deciding every open question as `proposed`.

## Acceptance

- [x] `skills/loom-autopilot/SKILL.md` exists with frontmatter: `name: loom-autopilot`, a `license: MIT` line, and `metadata:` with `internal: true`.
- [x] The description is at most 1024 characters, contains the words `Use when`, and contains no colon followed by a space.
- [x] The skill takes named roadmap row ids and runs them in the given order. When no ids are given, or the target is unclear, it asks what to run and recommends an order. It never picks rows itself.
- [x] Preflight: it runs `node .loom/validate.mjs roadmap`, checks each named row has `Work` set to `none`, and runs `git status`. A row that is `deferred` or `dropped` is refused.
- [x] For each row it creates `docs/work/<id>/` with `spec.md` and task files, without an interview round. The row's Item text is the problem statement. Every choice it makes is a decision row with source `proposed`. It sets the row's `Work` to the work item id and runs the roadmap command.
- [x] It follows the steps of `loom-spec-and-implement` for each row, and it never stops to ask an open question. Every open question becomes a `proposed` decision.
- [x] After each item's review passes, it merges the item with a fast-forward merge under the existing merge rules of `loom-implement`, before the next row starts. The run sets the finish value to `merge` for this run only.
- [x] It writes `questions.md` in the item folder, one row per `proposed` decision that needs review, with the columns `Decision | Work | Status` and status `open`.
- [x] After each item's merge, `questions.md` has a line `Commits:` followed by the item's commit hashes, oldest first. The review skill reverts from this line, so the list must include the code commits, not only the folder's commits.
- [x] Hard stops, which end the run: before any push, pull request or remote creation; when a merge is not safe.
- [x] Other stops, which end the run: a blocked task; a change outside a task's owned paths; an owned path that holds uncommitted changes the run did not make.
- [x] Subagents: task implementation goes to `loom-implementer` and review to `loom-reviewer`, one task at a time. The skill says that no subagent starts another subagent.
- [x] Each turn it prints one status line that names the rows done, blocked and next, and it says that the user's goal reads that line. The skill tells the user to type the goal, with the condition it prints, before the run starts.
- [x] Context: the skill states that the run's state lives in the work item files and the roadmap, and that auto-compaction is accepted.
- [x] The report at the end lists the work items, their commits in order, the review verdicts and every `proposed` decision. It says that reverting a stacked run needs the commits in that order.
- [x] It ends with a `## Next step` section that recommends `loom-review-proposed` when any `proposed` row needs review, and at most two alternatives, each in a code block.
- [x] It never pushes and never opens a pull request.

## Notes

Write the skill in English, in the same voice and layout as `skills/loom-spec-and-implement/SKILL.md`.
Do not copy the spec and implement steps; point to `../loom-spec/SKILL.md` and `../loom-implement/SKILL.md`
the way `loom-spec-and-implement` does, and say which of their rules the run overrides: the stop on an
undecided question, and the interview.

The status line names the goal condition the user must type, for example: `autopilot: done R3 R7 | blocked none | next R7`.

The skill has no templates folder; it uses the templates of `loom-spec`.

## Evidence

```
$ node -e "const s=require('fs').readFileSync('skills/loom-autopilot/SKILL.md','utf8');for(const w of ['loom-autopilot','proposed','Next step','questions.md','loom-implementer','loom-reviewer'])if(!s.includes(w))process.exit(1)"
exit 0
```
