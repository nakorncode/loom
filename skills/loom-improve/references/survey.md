# Survey and triage

Adapted from mattpocock/skills (MIT).
Adapted from kucherenko/jscpd (MIT).

## Where to look first

Change pays off where change happens. With no area named, list the files changed most in recent history:

```
git log --since="6 months ago" --name-only --pretty=format: | grep . | sort | uniq -c | sort -rn | head -30
```

This needs a POSIX shell such as Git Bash. In PowerShell:

```
git log --since="6 months ago" --name-only --pretty=format: | Where-Object { $_ } | Group-Object -NoElement | Sort-Object Count -Descending | Select-Object -First 30
```

Leave out lock files, generated files and vendored code. A file that is both often changed and hard to read comes first. A file nobody changes is left alone even
when it is ugly. With a young or flat history, take the whole project by module.

## Lenses

One read-only agent per lens, all started together, each with its own lens only. `subagents.md` says what
its prompt holds.

| Lens | Asks |
|---|---|
| duplication | where is one rule, shape or intent written more than once? |
| shape and dependencies | which modules are pass-throughs, which leak their insides, which import each other or import outward? |
| complexity and dead code | what must a reader hold in mind here that they need not, and what can nothing reach? |
| contracts and errors | where is data loose, checked twice, or not checked where it enters; where are failures swallowed? |
| tests | what is covered, what pins how instead of what, what would stay green if the logic were wrong? |
| performance, only when the request or a signal calls for it | what is measurably slow, and where does the time go? See `performance.md`. |
| security, only when the request or a signal calls for it | where does outside input, sign-in, personal data or money pass unchecked? See `security.md`. |

Questions that find friction: where does one concept need many files to understand? Which interface is nearly
as large as what it hides? Where do the real bugs sit in how functions are called rather than in them?

## A finding

```
F<n> | lens | path:line (every site) | what is wrong | evidence | proposed move | risk low, medium or high
```

- Evidence is something read or run: the lines, the call sites, the command and its output. A matching name is
  not evidence.
- Risk is low for a rename or a move inside one module that a tool performs, medium for a hand edit across
  files or a changed internal interface, high for anything others depend on, stored data, or code without
  tests.

## Triage

1. Read every cited place. Drop what does not hold.
2. Merge findings with one cause. Many pairs of look-alikes in one place usually mean one missing module.
3. Rank by how often the code changes times how much the problem slows that change. Groundwork that unblocks
   others goes first.
4. Reject, with a reason: code about to be deleted or replaced; a gain that cannot be named as something less
   to hold in mind or fewer places to touch; a move a decision record forbids, unless new evidence reopens it;
   a shared abstraction that would need a vague name.
5. Set aside, as a question for the owner, what only the owner can settle.
6. Keep the rejected list in the work file, so that a later run does not propose the same again. With
   `changes` there is no work file: put it in the report in chat.

Zero findings is a valid result.
