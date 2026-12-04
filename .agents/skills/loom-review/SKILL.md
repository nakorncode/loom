---
name: loom-review
description: Review a branch, a diff or a work item against the repository's standards and the work item's spec, fix the findings that fall within the spec, and record the result. Use when the user asks to review a branch or diff, to check a work item before it is merged, or to run the review step on its own.
license: MIT
metadata:
  internal: true
---

# loom-review

Review one branch, diff or work item, either on its own or from loom-implement's review step. Chat in the user's language; every file, commit message and review record is English.

Adapted from mattpocock/skills (MIT).

## 1. Input

Take one of these inputs:

- A branch or a diff named by the owner. The base is the merge base of the reviewed head with the default branch, unless the owner names another commit; that commit is the base.
- A work item id. The head is the branch `loom/<id>`, read from its worktree folder `.loom/worktrees/<id>` when that folder exists. The base is the merge base with the default branch.
- Nothing named. Review the current branch against its merge base.

The default branch is the one the remote's head names, otherwise the local `main` or `master`. Ask when neither or both exist.

Run `node .loom/validate.mjs check` before the review. A failure stops the run and is reported with its output.

When the input is a work item id, read its spec, the rows of its decision table and its task files. When the owner named a change instead of a work item, that change is the spec.

## 2. Review in one pass

A direct run makes one pass that covers both headings below. When loom-implement calls this skill, run the same pass in a sub-agent and return its report to loom-implement. Read the diff from the base to the head, and read whole files where a finding needs more context.

### Standards

Check the diff against the repository's written rules: the instruction files at the root (such as AGENTS.md and CLAUDE.md) and any file they name. Derive every rule from those files, and do not apply rules remembered from other repositories. Record the file that states each rule a finding breaks.

### Spec

Check the diff against the work item's spec: each acceptance item, checked by running its check or by reading the code, and each decision in force. Tick an acceptance item in the spec only when it holds. When the owner named a change, each claim the owner made about that change is an acceptance item.

### Findings

Give each finding a number (F1, F2 and so on), say what is wrong and where, and name its axis (Standards or Spec). Mark its severity as `blocking` or `minor`. Mark it as within the spec when it breaks an acceptance item, a decision in force, or a rule on a path that a task of the work item owns. Any other finding is beyond the spec.

## 3. Fix rounds

- Fix every finding within the spec, in at most two fix rounds. A round fixes the open in-spec findings and then checks them. Findings still open after the second round stay open.
- Check each fix with the verify command of the task it touches, and with `node .loom/validate.mjs check`. A fix that fails either check is undone, and its finding stays open.
- A fix that passes its checks is one commit on the reviewed branch, with an English message that names the finding. A fix that needs a path no task owns is beyond the spec.
- When the input is an uncommitted diff, no fix is committed; the report says so.
- When a work item is in the run, read the `finish` value in `.loom/config.json`. A missing file or key means `commit-branch`. When the value is `do-nothing`, every fix and the review file stay uncommitted in the worktree folder `.loom/worktrees/<id>`, and the report names that folder and every uncommitted path. When the value is not one of the four known values, stop before any commit and ask.
- A change beyond the spec is never applied. Write it as a proposal with its finding number and the reason it lies beyond the spec.

## 4. Verdict

- `pass` when no blocking in-spec finding remains after the fix rounds.
- `changes-required` otherwise.

Minor findings and proposals do not change the verdict.

## 5. Record

With a work item id, write `docs/work/<id>/review.md` with this frontmatter:

- `work_item`: the work item id.
- `created`: the time of this review, in ISO 8601 with its offset.
- `base`: the commit the reviewed diff starts from.
- `verdict`: `pass` or `changes-required`.

The body has `# Review: <work item title>`, then `## Checked` with a Spec line and a Standards line, then `## Findings` as a table with the columns `#`, `Finding`, `Severity` and `Resolution`. A resolution is `fixed in commit <hash>`, `proposal`, `open` or `accepted debt`. Last comes `## Accepted debt`, listing each item left on purpose and its reason, or `none`.

Then run `node .loom/validate.mjs check`. Commit the review file as one commit, `docs: record review of <id>`, unless the finish value is `do-nothing`. Do not change the spec status here; loom-implement sets it after a pass.

Without a work item id, print the report in chat only: the verdict, what was checked, the findings table and the proposals. Write no file.

## Next step

End with one recommended command and at most two alternatives, each on its own line in a code block and written for the harness in use: `/name` in Claude Code, `$name` in Codex, `@name` in OpenCode. Add the work item id when there is one. Start none of them yourself.

The first line is the recommended command. After a work item review, `loom-implement <id>` closes a passing item or takes the new task of a failing one. The other lines are alternatives.

```
/loom-implement <id>
/loom-roadmap
/loom-interview
```
