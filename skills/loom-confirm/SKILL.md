---
name: loom-confirm
description: Show the choices that were made for the owner and apply their answers - keep, change or undo. Use when the owner asks to check or confirm the choices waiting for them.
license: MIT
disable-model-invocation: true
---

# loom-confirm

The open entries of `docs/CHOICES.md` are choices the model made while working. The owner answers them here.
Talk in the primary language; working files are English. Without the file or without an entry, say that nothing is
waiting and recommend `loom-next`.

## 1. Look

For each entry, read the work it names and the files it affects today. Say when later work has overtaken it.

Group the entries by the plan row and the work they belong to. The row is the entry's `Plan:` line; without that
line, take the row of `docs/PLAN.md` that names the work, when there is one.

## 2. Show

Write one reply that holds every open entry as plain chat text, then end the turn and wait. Use no
interactive question form. Write for someone who has not read any file. Start with one line per group that
says how many entries it holds. Then show one group after another, rows in the order of the plan and work
without a row last. Head each group with one line:

```text
📌 **P<n> - <what the row is for>** (<work item id or commit message>)
```

Without a row, head it with what the work was about and the same parentheses. Under the heading, for each
entry:

```text
❓ **C1** - **<the choice, phrased so that "yes" keeps it>**

<Two to four sentences: what was being done, what was chosen, why it was unsure, and what it affects today.>

- **A:** keep <what was chosen>
  - Pros: <...>
  - Cons / risk: <...>
- **B:** <another way>
  - Pros: <...>
  - Cons / risk: <...>
- **C:** undo it
  - What is removed: <...>

➡️ **Recommend: A** - <why, in one or two lines>

---
```

Offer every real other way, each with its pros and cons, and no filler. Close by saying that loose answers
are fine, such as `keep all`, `keep all P2`, `C2 B` or a sentence, and that an entry left out stays open. No next-actions
menu follows a waiting round.

## 3. Apply

Ask again only about an answer that is unclear.

- **Keep:** remove the entry.
- **Change:** make the change as `../loom-do/SKILL.md` says, then remove the entry.
- **Undo:** take back that one choice and keep the rest of the work. Say what will change and ask for a yes
  in this turn. Then make the change as a new commit. Use `git revert` only for a commit that holds nothing
  but that choice, and never rewrite history. Remove the entry.

When the entry belongs to work that is `blocked`, its result exists only on the branch `loom/<id>`: open the
branch in a worktree as `Where to work` of `../loom-do/SKILL.md` says, make the change or undo there, commit
and push, and remove the entry on the default branch. Remove the worktree only when you made it; one the session
already had goes back to its earlier branch. When another session has the branch open, leave the entry and say
so.

An answer that later work must respect becomes a decision, `docs/decisions/<id>.md` from
`../loom-spec/templates/decision.md`. When the work item file exists, add the answer to its decisions.

Keep the `Highest id used` line. Commit as `docs: record the owner's choices` and push.

## End

Say what each entry is now. Recommend the next plan row, or `loom-next`.
