---
id: 20261208-2048-handoff-names-target
status: active
created: 2026-12-08T20:48:00+07:00
kind: feature
---

# A handoff names its target repository, and its receiver checks the claims it makes about loom skills

## Problem

A handoff record is read by a session that may work in another repository, and its Recheck lines then run in
whatever checkout the reader is in. The record does not say which repository it was written for, so a reader can
run it against the wrong repository and get differences that are not real, and its Next step can then act there.
Its claims about loom skills also go stale when a skill changes, and the reader has no rule to read the skill as
it is now before it trusts a claim.

## Decisions

| # | Decision | Why | Source |
|---|---|---|---|
| D1 | The record names its target repository in its frontmatter, in the field `target_repository`, with the name of the repository and never a path. | The receiver must know which repository the record is for before it runs any line. A path would name this machine, and the record is committed. | assistant: step 4 of loom-handoff already keeps paths that exist only on this machine out of a committed record. |
| D2 | The receiver compares `target_repository` with the folder name of its own checkout. When they differ, it stops before any Recheck line and names the repository the record is for. | Recheck lines run against the wrong repository give differences that are not real, and the Next step would act there. | assistant: the picking-up section already stops and reports differences rather than going on. |
| D3 | A claim about what a loom skill does names the path of that skill's `SKILL.md` on a line of its own. The reader reads that file as it is now before it trusts the claim, and a claim the file no longer supports is reported as a difference. | A skill changes between versions, and a claim written from an older reading would send the reader wrong. | assistant: step 3 of loom-handoff already requires a Recheck to name the file a claim rests on. |
| D4 | The name is the folder name of the checkout, such as `loom`, and not the name of a remote. | A local repository may have no remote, so the check needs no network. Why unsure: a folder name is not a fixed name of the repository, and a clone under another folder name would be refused. The cost if it is wrong is that the owner renames the field in that record. | proposed by assistant: the choice binds the check of D2, which the receiver reads. |
| D5 | The template keeps its sections. Only its frontmatter gains the field, and its Recheck placeholder names the path of a skill file. | A new section would lengthen every record, and the Recheck section already carries the claims. | assistant: the template's current sections, and the Recheck sentence that the existing tests pin. |

Withdrawn: a separate section for claims about skills; comparing the remote's URL instead of the folder name;
a hard failure in place of stop-and-report.

## Acceptance

- [ ] The template's frontmatter has a `target_repository` line that asks for a name and never a path; proof:
  `node --test tests/handoff.test.mjs` passes.
- [ ] The writing step of loom-handoff sets the field to the folder name of the checkout and never to a path; proof:
  the handoff test passes.
- [ ] The picking-up step compares the field with the folder name of this checkout and, when they differ, stops
  before any Recheck line and names the repository the record is for; proof: the handoff test passes.
- [ ] A claim about a loom skill names its `SKILL.md` path in Recheck, and the reader reads that file as it is now
  before it trusts the claim; proof: the handoff test passes.
- [ ] The Recheck sentence pinned by the lean-skills test keeps its words; proof:
  `node --test tests/lean-skills.test.mjs` passes.
- [ ] The Unreleased section of the changelog holds an entry for this change; proof:
  `node --test tests/changelog.test.mjs` passes.
- [ ] The installed copies and the lock file match the sources after the sync; proof:
  `node --test tests/sync.test.mjs` passes.
- [ ] The full suite passes; proof: the tester runs `node --test tests/*.test.mjs` and reports no failure.

## Out of scope

- The other sections of the record and the wording of its Next step.
- Existing handoff records, including the user's own file under `docs/handoff/`, which stays untouched.
- Checking claims about skills outside this repository.

## Technical shape

The change is wording in the skill text and the template of loom-handoff, plus one test file that pins the new
sentences. The installed copies and the lock file follow from the sync script. No code changes.

## Registration points

- README skill table: not touched; no skill is added or renamed, and the README line for loom-handoff stays true.
- Install lines of loom-init: not touched; no skill is added.
- Managed block of the instruction file and its template: not touched; the change adds no command and no skill.
- Copies and lock file from the sync: task 02 owns `.agents/skills/loom-handoff`, `.claude/skills/loom-handoff`
  and `skills-lock.json`.
- CHANGELOG: task 02 owns it.
- GLOSSARY.md: not touched; no term is settled here.
- Tests that name skills: `tests/lean-skills.test.mjs` and `tests/fixtures.test.mjs` name the skill and its template.
  They are not touched, and their pinned sentences keep their words. The new test file is owned by task 01.

## Risks and unverified facts

- A clone whose folder has another name is refused by the check of D2 until its record's field is renamed (D4).

## Provenance

- none
