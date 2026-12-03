---
work_item: 20261203-1423-merge-after-implement
created: 2026-12-03T14:45:00+07:00
base: fa195fdea082586e6300b0ae26d09133310527d4
verdict: pass
---

# Review: Choose whether a finished work item is merged right away

## Checked

- Spec: acceptance items 1 to 7, read, diffed or run; the full test suite, 118 of 118 passed with
  exit 0; the document check passed. After task 04: the second review of its diff, and the full suite,
  118 of 118 passed with exit 0.
- Standards: the repository rules applied to the diff.

## Findings

| # | Finding | Severity | Resolution |
|---|---|---|---|
| F1 | Commits added or rewritten after a passing review could be merged unreviewed | blocking | fix task 04 |
| F2 | No objective test for commits the work item did not make | minor | fix task 04 |
| F3 | The answers to an unsafe merge were not limited | minor | fix task 04 |
| F4 | A failed check after merging did not say the default branch had moved | minor | fix task 04 |
| F5 | The printed push could carry earlier unpushed commits without saying so | minor | fix task 04 |
| F6 | The safe delete can refuse a branch that was pushed earlier, and a remote branch stays | minor | accepted debt |
| F7 | The setup question's recommendation was worded for several choices | minor | fix task 04 |
| F8 | The interview did not record the answer that dropped the third mode | minor | fix task 04 |
| F9 | The new decision record left two stops out of its list | minor | fix task 04 |
| F10 | Code amended into the closing commit on an unmoved base is not detected | minor | accepted debt |
| F11 | The base is not recorded when the branch is created, so a later session reconstructs it | minor | accepted debt |
| F12 | Rerunning an already merged work item ends in a needless stop | minor | accepted debt |
| F13 | After a failed fetch the stated ways on leave out a plain retry | minor | accepted debt |
| F14 | Task 04 also updated the interview record, which its owned paths did not list | minor | accepted debt |

## Accepted debt

- F6: the refusal is quoted to the user and nothing is lost.
- F10 and F11: closing them needs the reviewed commit and base recorded at fixed moments; a later
  work item can add that.
- F12 and F13: both stop safely.
- F14: the file is the work item's own record.
