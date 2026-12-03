---
id: 01
status: done
blocked_by: []
owns: [skills/loom-review-proposed]
verify: node -e "const s=require('fs').readFileSync('skills/loom-review-proposed/SKILL.md','utf8');for(const w of ['loom-review-proposed','proposed','revert','Next step'])if(!s.includes(w))process.exit(1)"
---

# Write the loom-review-proposed skill source

## Goal

The repository holds the source of a skill that lists the `proposed` decisions of every work item and
lets the user keep, change or revert each one.

## Acceptance

- [x] `skills/loom-review-proposed/SKILL.md` exists with frontmatter: `name: loom-review-proposed`, a `license: MIT` line, and `metadata:` with `internal: true`, as the other skills have.
- [x] The description is at most 1024 characters, contains the words `Use when`, and contains no colon followed by a space.
- [x] The skill reads the `proposed` rows of the decision table in each work item's `spec.md`, and the rows in each work item's `questions.md` when that file exists.
- [x] The skill shows the rows grouped by work item, with the id, the decision, the reason and the commit that made it.
- [x] For each row the user can keep it (mark it reviewed in `questions.md`), change it (edit the decision row and ask the user whether to write a follow-up task), or revert it.
- [x] A revert runs only after the user says yes in that turn. It reverts the work item's commits newest first, one revert commit each, then runs `node .loom/validate.mjs check`.
- [x] The skill never pushes and never opens a pull request.
- [x] It ends with a `## Next step` section that recommends one command and at most two alternatives, each in a code block, as the other skills do.
- [x] It writes only inside the work item folders it reads, and it writes no other file.

## Notes

Write the skill in English, in the same voice and layout as `skills/loom-roadmap/SKILL.md`: short sections, imperative sentences, no emoji.

The `questions.md` file has one table per work item with the columns `Decision | Work | Status`. Its
status is `open` until the user keeps or changes the row; `reviewed` after a keep; `changed` after a
change. The file is created by the autopilot skill, not by this skill; this skill only reads and updates it.

The skill names the work item folders as `docs/work/<id>/`, since it is the repository's convention.

## Evidence

```
$ node -e "const s=require('fs').readFileSync('skills/loom-review-proposed/SKILL.md','utf8');for(const w of ['loom-review-proposed','proposed','revert','Next step'])if(!s.includes(w))process.exit(1)"
exit 0
```
