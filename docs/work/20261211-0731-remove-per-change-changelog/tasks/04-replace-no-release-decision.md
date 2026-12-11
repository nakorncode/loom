---
id: 04
status: open
blocked_by: []
owns: [docs/decisions/20261207-1540-local-alpha-without-releases.md, docs/decisions/20261211-0731-changelog-from-commits.md]
---

# Replace the decision that asks for a per-change entry

## Goal

Decision 20261207-1540 is replaced by a successor that keeps what still binds and drops the per-change sentence.

## Acceptance

- [ ] `docs/decisions/20261211-0731-changelog-from-commits.md` exists, from `skills/loom-spec/templates/decision.md`, with `work_item: 20261211-0731-remove-per-change-changelog`. It restates: no tag, no GitHub release, no npm publish, the package stays `private`, the install from the default branch, the owner tries changes from a local clone, and no path upgrades a repository set up by an earlier release. It replaces the sentence that a change gets a hand-written entry, with: the CHANGELOG is written at release time from the commits since the release baseline.
- [ ] The baseline is the commit that last set the version in `package.json`, as the spec's D2 says.
- [ ] `docs/decisions/20261207-1540-local-alpha-without-releases.md` is deleted in the same commit.

## Notes

Do this task before task 03 is closed, so the release skill and the decision agree. Keep the successor's sections: Decision, Why, Consequences.
