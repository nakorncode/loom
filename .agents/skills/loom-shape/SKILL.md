---
name: loom-shape
description: Interview the user in rounds until every open decision is settled, and record the interview in a work item. Use when the user wants to shape, plan or stress-test a feature or change before a spec.
license: MIT
metadata:
  internal: true
---

# loom-shape

Interview the user relentlessly until you reach a shared understanding. Map it as a **design tree**:
every decision branches into the decisions that hang off it.

Adapted from mattpocock/skills (MIT).

## Record

The interview lives in `docs/work/<id>/interview.md`, `<id>` being `YYYYMMDD-HHmm-<slug>` from the
current time. Continue the existing folder when the topic already has one; otherwise create it from
`templates/interview.md` (beside this file). Update it after every round. Write it in English,
recording each answer faithfully and translating it when the chat is in another language.

## Rounds

Work the tree in **rounds**. The **frontier** is every decision whose prerequisites are already
settled. Ask the whole frontier in one round, then wait for the answers. A question that depends on
another question still open belongs to a later round.

Write each round in the user's chat language, as plain chat text.

### Facts first

Finding facts is your job. Before asking, check every fact a question depends on with the tools you
have; use a sub-agent for anything larger than a quick lookup, and meanwhile ask what does not depend
on it. Mark each fact `verified` (checked in this session, with path and line, command or URL) or
`unverified` (name what would settle it). Decisions belong to the user.

### Round format

Number questions `Q1`, `Q2`, one scheme per session. Each question:

```
❓ **Q1** - **<title, phrased so that "yes" accepts your recommendation>**

<One paragraph of 2-4 sentences: what this decides, why now, the evidence inline with anything
unconfirmed marked unverified, ending with "choose whether to X or Y".>

- **A:** <the option>
  - Purpose: <what it achieves>
  - Pros: <...>
  - Cons / risk: <...>
- **B:** <the option, or one line covering purpose, pro and con when that is enough>

➡️ **Recommend: A** - <why, in one or two lines>

---
```

- Options are `A` to `D`. More than four means the question is two questions.
- Every question carries a recommendation; name several letters when a combination is best.
- Each question must be answerable cold, by someone who reads only that paragraph and its options.
- Accept loose answers: `A`, `Q1=B`, `A + C`, `all recommended`, or prose. Act on the intent.
- From round two, open with one line per settled decision, then a legend naming every code the round
  still uses (more than about eight codes means two rounds).
- A settled decision stays settled until the user or new evidence reopens it; cite the evidence.

## Finish

The interview is done when the frontier is empty. Post one summary in the chat language:

- **Decisions:** each question with the chosen letter and its words.
- **Plan:** the ordered steps.
- **Out of scope / open items.**
- **Risk and undo:** what can be reverted and what cannot.

End the summary with this choice:

- **A:** write the spec and do the work now (`loom-spec-and-do`). Recommend this.
- **B:** write the spec only (`loom-spec`).

When the work should happen in a fresh session, add **C:** save a handoff (`loom-handoff`).

`go` or `do it` means A. A reply that contains a correction or a new answer updates the summary and
offers the choice again, even if it also names a letter. Otherwise a letter starts that skill for
this work item at once.
