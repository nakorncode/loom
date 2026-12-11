---
id: 05
status: open
blocked_by: [01, 02, 03, 04]
owns: [README.md, docs/decisions/20261211-1559-restore-commit-branch-merge-push.md]
---

# Describe the fourth finish mode in README.md and record the decision

## Goal

`README.md` describes `commit-branch-merge-push` in its finish-mode list, with the push waiting for the
owner. A decision record `docs/decisions/20261211-1559-restore-commit-branch-merge-push.md` states D1 to D5
of the spec and says it amends the mode list of `20261208-0926-loom-installs-only-markdown`.

## Acceptance

- [ ] `README.md` finish-mode list names four values and the push rule.
- [ ] The decision file has frontmatter `id`, `status: in-force`, `superseded_by: none`, `created`, `work_item: 20261211-1559-restore-commit-branch-merge-push`.
- [ ] The decision file has the sections Decision, Why and Consequences, in English.
- [ ] `grep -n "commit-branch-merge-push" README.md docs/decisions/20261211-1559-restore-commit-branch-merge-push.md` finds both.

## Notes

Text only, the lead edits it directly. The old decision `20261208-0926` is not edited. Check: the grep lines above.
