# Sub-agents

Pick each agent as `../../loom-do/SKILL.md` says: first a profile the owner or project configured that fits.
Without sub-agents, do the same phases one after another yourself and say so.

Adapted from obra/superpowers (MIT).

## Who works beside whom

- Readers run together. Writers run one at a time.
- No agent starts another agent.
- Hand work over as files and paths rather than pasted history: the work file, the finding list, a diff file.
- A prompt carries its task, the interfaces it touches and the rules that bind it, and nothing else.

## Survey agent

Give it: the area, one lens with its question from `survey.md`, what to leave out, the finding format, and a
length limit. Tell it to change nothing and that an empty list is a valid answer. It reports what it could not
read.

## Implementing agent

Give it: the work file and task, the files it may change, what must not change in behavior, the check, and the
tools to prefer for moves and renames. Tell it to commit nothing, to stop and say so when the task does not
match the code instead of guessing, and to report in a few lines: done, done with doubts, needs context or
blocked; the files; the check it ran and what it showed.

A blocked or lost agent is never retried unchanged: give more context, a smaller task, or do it yourself.

## Reviewers

Give each: the task text, the binding rules copied word for word, the diff, and the check's output.

- The implementer's report is a claim to verify, not a fact. Its reasons do not lower the weight of a finding.
- Do not tell a reviewer what not to flag.
- A reader changes nothing, and no writer changes the files while readers read them.
- Each finding has `path:line`, how it fails, and a severity: blocks, should fix, or minor.
- A reviewer names what it could not check; you settle those yourself.

The two readers are those of `../../loom-review/SKILL.md`: one for what was asked, one for the rules. The
first also asks whether every input still gives the same output, error, side effect and order, and whether
there are fewer concepts, branches, layers or places to edit than before, or the complexity has only moved.

A task that `security.md` calls risky gets a third reader after the change and before its commit, with the
task's diff and the list in that file.

## Fix rounds

Send findings word for word. A re-check covers those findings and the fix diff only, and answers each with
fixed or not fixed. The limit of rounds is in `../../loom-review/SKILL.md`. What is left open is reported with
your ruling on it: wrong, can wait, or blocks the task.

## Rulings

Do not stop the run for a question you may settle under `../../loom-do/SKILL.md` section 3. Decide, write what
was decided, why and what it costs if wrong into the work file (with `changes`, into the report), and list it
for the owner when that section asks for it.
