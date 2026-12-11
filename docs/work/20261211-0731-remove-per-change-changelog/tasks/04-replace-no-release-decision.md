---
id: 04
status: done
blocked_by: []
owns: [docs/decisions/20261207-1540-local-alpha-without-releases.md, docs/decisions/20261211-0731-changelog-from-commits.md]
---

# Replace the decision that asks for a per-change entry

## Goal

Decision 20261207-1540 is replaced by a successor that keeps what still binds and drops the per-change sentence.

## Acceptance

- [x] `docs/decisions/20261211-0731-changelog-from-commits.md` exists, from `skills/loom-spec/templates/decision.md`, with `work_item: 20261211-0731-remove-per-change-changelog`. It restates: no tag, no GitHub release, no npm publish, the package stays `private`, the install from the default branch, the owner tries changes from a local clone, and no path upgrades a repository set up by an earlier release. It replaces the sentence that a change gets a hand-written entry, with: the CHANGELOG is written at release time from the commits since the release baseline.
- [x] The baseline is the commit that last set the version in `package.json`, as the spec's D2 says.
- [x] `docs/decisions/20261207-1540-local-alpha-without-releases.md` is deleted in the same commit.

## Notes

Keep the successor's sections: Decision, Why, Consequences.

Run: the full suite `node --test tests/*.test.mjs` gave 86 tests, 86 pass, 0 fail after the old file was removed. References to the old id remain in closed work items and a handoff record, which are history; `docs/ROADMAP.md` line 92 is recorded as a risk in the spec.
