---
id: 01
status: done
blocked_by: []
owns: [skills/loom-spec/SKILL.md, skills/loom-implement/SKILL.md, skills/loom-autopilot/SKILL.md, skills/loom-review-proposed/SKILL.md]
---

# Write the note level into four skills

## Goal

A less sure choice that binds nothing else is noted, and any other less sure choice stays proposed, in the three places
that decide without an interview and in the review skill.

## Acceptance

- [x] loom-spec section 1, the paragraph for a work item without an interview: keep the sentence "When you are less
  sure, decide it with your recommendation" and the words `source that starts with `proposed`, such as `proposed by
  assistant`` in the same paragraph. Add before them one sentence: a choice that binds nothing else, one that no other
  row, task, decision or work item reads, gets a source that starts with `noted`, such as `noted by assistant`. The
  phrase `binds nothing else` appears in it.
- [x] loom-implement section 3, step 2: after the sentence that ends "and go on, unless it is a serious matter of
  section 1, which stops the run.", add one sentence: a choice that binds nothing else may take a source starting with
  `noted` instead, as the spec skill says. The sentence it extends keeps its words.
- [x] loom-autopilot section 3, step 3, the default-mode bullet: the sentence "A less sure one, a real toss-up between
  options, gets a source starting with `proposed`." stays, and gains the words: "or a source starting with `noted` when it
  binds nothing else". The full-mode bullet and the unanswered-round bullet stay unchanged.
- [x] loom-review-proposed, the paragraph that defines a proposed decision: add one sentence that a choice which binds
  nothing else is recorded as `noted`, and is not reviewed here.
- [x] Nothing else in the four files changes.

## Notes

Text only. The lead writes this task. Keep the wording of the surrounding paragraphs, and wrap at about 110 columns.
Read each file's current text before editing it.
