---
id: 09
status: done
blocked_by: [08]
owns: [skills, tests, .agents, .claude, skills-lock.json]
verify: node --test tests/*.test.mjs
---

# Apply the review findings on the shorter flow

## Goal

An independent review of the shorter-flow change leaves no known problem before publishing.

## Acceptance

- [x] A run asks before touching uncommitted changes it did not make inside a task's paths.
- [x] The documents a spec writes, including decision records and their index, are committed.
- [x] An unanswered question is recorded in the spec, and a spec without tasks goes back to
  `loom-spec`.
- [x] Choices made during the work are recorded as `proposed`.
- [x] Every ending path names a next step, and `go` after the interview means the recommended choice.
- [x] Setup tells the user when it adds a skill to an existing setup without updating the others.
- [x] The tests reject each removed approval wait.

## Notes

The user asked for this independent review and then for the rest of the work. A reviewer agent on a
Sonnet model read the diff from 6320ecf to b0e8376; a Haiku agent applied the fixes. The review
found two problems it rated blocking and seven minor ones. No model has run the changed skills since.

## Evidence

```
$ node --test tests/*.test.mjs
ℹ tests 65
ℹ pass 65
ℹ fail 0
exit 0
```
