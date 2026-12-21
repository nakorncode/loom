---
name: loom-goal
description: Settle what a project is for and record it in docs/GOAL.md. Use when the project has no goal yet, or the owner wants to say or change what it is meant to achieve.
license: MIT
---

# loom-goal

Talk in the primary language; `docs/GOAL.md` is English.

## 1. Look

When `docs/GOAL.md` exists, sum it up and change only what the owner asks. Otherwise read what the folder
already holds, so that you propose from facts and do not ask what the files answer.

## 2. Propose and ask

Post one plain round that covers each heading of `templates/goal.md` beside this file. Use everyday words and
give your proposal for each, saying when it is a guess. When nothing is known yet, open by asking what they
want to achieve and for whom. Then end the turn and wait; the goal is the owner's to set. Accept loose
answers such as `recommended`.

## 3. Write

Write `docs/GOAL.md` from the template, on one screen.

The short goal must not lose the rest. Go back over everything the owner proposed in this session, and note in
`docs/IDEAS.md`, as the `Ideas` rules of `docs/LOOM.md` say, whatever is not in the goal, the plan or the
idea list. Tell
the owner what went into the goal and what was noted, by id.

Commit both as `docs: set the project goal` and push when there is a remote.

When a changed goal conflicts with a decision in `docs/decisions/`, list those decisions with the reason and
ask before changing any of them.

## End

Recommend `loom-plan`, to lay out the steps. The alternatives are `loom-tools`, when the tools to work with
are not chosen, and `loom-interview`, to talk the first piece of work through.
