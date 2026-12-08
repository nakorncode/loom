---
id: 02
status: open
blocked_by: [1]
owns: [docs/decisions/20261208-2350-note-level-below-proposed.md, docs/decisions/20261205-1545-delegate-open-choices-when-the-interview-is-skipped.md, docs/decisions/20261205-1546-recommend-commands-and-start-no-interview.md, README.md]
---

# Replace the decision that defines the two sources, and name the note in the README

## Goal

The successor decision restates what still binds and adds the note level; the replaced record is deleted; the record
that cited it names the successor; the README sentence about unsure choices names `noted`.

## Acceptance

- [ ] `docs/decisions/20261208-2350-note-level-below-proposed.md` exists, with the decision template's frontmatter:
  `id` equal to its file name, `status: in-force`, `superseded_by: none`, `created` with an offset, and
  `work_item: 20261208-2350-note-level-below-proposed`. Its body has the sections Decision, Why and Consequences. It
  restates the 75 percent threshold, the source `assistant`, the interview rule, the autopilot and full-mode rules,
  and the serious matters that stop every run; it adds the `noted` level of D1 and the rule of "binds nothing else";
  it says a choice from an unanswered round stays `proposed`.
- [ ] `docs/decisions/20261205-1545-delegate-open-choices-when-the-interview-is-skipped.md` is deleted with `git rm`.
- [ ] `docs/decisions/20261205-1546-recommend-commands-and-start-no-interview.md` names the successor where it cited the
  deleted record, and nothing else in it changes.
- [ ] README: the sentence "Without an interview, the model settles each open choice and marks an unsure one `proposed`"
  keeps its words, and continues with: "or `noted` when it binds nothing else". Nothing else in the README changes.

## Notes

Text only. The lead writes this task. The successor restates the binding parts in English, in its own words; it does
not copy the old text whole.
