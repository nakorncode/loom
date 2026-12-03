---
work_item: 20261203-0801-build-loom
created: 2026-12-03T08:20:00+07:00
---

# Interview: re-initialize loom

The interview that produced decisions D1-D16. The conversation was held in Thai; questions, options,
reasons and answers are translated and condensed. Machine-local and personal details are removed.

## Facts

| Fact | State | Source |
|---|---|---|
| The previous guard accepted stray root and plan files and refused an ordinary documentation file | verified | run in a scratch repository during the interview |
| The previous remote had no pull requests, issues or forks | verified | checked during the interview |
| The `skills` CLI hides internal skills from listing and still installs them by name | verified | version 1.10.0, local source only |
| microsoft/apm documents an audit command | unverified | known from its documentation; trying it would settle it |

## Settled before the interview

Agreed in the audit and planning conversation that preceded round 1: rebuild from nothing; fix what
the audit of the previous pack found; prefix skills with `loom-` so a personal skill of the same name
is unlikely to shadow a repository skill; keep `equip` as the repository's skill manager; installing
the pack yields only `loom-init`, which installs the rest into the repository (D1, D2).

## Round 1

### Q1. Is the new repository public?

- A: public from the first push. Any contributor can install at once; needs a scan for personal data
  and upstream attribution first.
- B: private until one full cycle works, then open it. Time to polish; others cannot try it yet.
- C: private permanently. Full control; everyone needs access.
- Recommended: B, because there is nothing for others to use before one cycle works.
- Answer: A (D15).

### Q2. Which harnesses does the first release support?

- A: Claude Code, Codex, OpenCode. Best confirmed by documentation; others still get `AGENTS.md`
  without a guarantee.
- B: A plus Mistral Vibe. One more harness to verify and test.
- C: every harness in the earlier matrix. Broad, but not testable, and the matrix ages quickly.
- Recommended: B, because the maintainer could try Vibe directly.
- Answer: A (D4).

### Q3. How are skills distributed?

- A: the `skills` CLI plus an own check for copy drift. Starts at once; the check is ours to keep.
- B: half a day trying microsoft/apm first. It documents an audit command; the work slips.
- C: APM straight away. More features on paper, far smaller community.
- Recommended: A. The three open questions about the CLI had just passed local tests, and APM was
  known from documentation only.
- Answer: A (D3).

### Q4. Do committed agent profiles name a model?

- A: commit roles without a model. Each person controls cost; results differ by model.
- B: commit a cheap model as the default. Similar and cheap results; it binds the team, and model
  names do not carry across harnesses.
- C: `loom-init` asks per repository. Most flexible; one more question at setup.
- Recommended: C, defaulting to A.
- Answer: C, with a concern: role-based agent profiles might cause trouble on other contributors'
  harnesses and should not restrict what they can do; `loom-init` could be a small wizard that lets
  the owner take agent profiles or leave them, among other things.
- Consequence stated afterwards and not objected to: profiles are off by default, every skill works
  without them, they are prefixed `loom-`, and no model is named unless the owner picks one (D6).

### Q5. In which language are repository documents?

- A: English files, chat in the user's language, and a repository may write an exception in
  `AGENTS.md`. Neutral and flexible.
- B: English only. Consistent and easy to check; unusable where documents must be another language.
- C: `loom-init` asks. Explicit; templates and validator become more complex.
- Recommended: A.
- Answer: first "A", then in the same round's reply "A: English only". Recorded as English only (D7).

### Q6. How strict is the validator about stray files?

First asked as: block malformed loom documents and only warn on other stray Markdown (A), block both
with an allowlist (B), or let each repository choose warn or strict through a config file (C).
Recommended B. The maintainer did not follow the question, asked for it to be checked, and said the
previous pack's decision records need not bind the answer. It was asked again in round 2.

### Q7. What is the validator written in?

- A: Node. Easier to test and to handle graphs, same on Windows and CI; non-JavaScript repositories
  need Node too.
- B: POSIX shell. No extra runtime in the hook; long and hard to change.
- Recommended: A, since the install path already requires Node.
- Answer: A (D8).

### Q8. Does `loom-shape` carry the maintainer's customised grilling format?

- A: copy it into `loom-shape` with MIT attribution. Everyone gets the same experience; upstream
  changes are followed by hand.
- B: install the upstream `grilling` skill and call it. Upstream updates; no customisation, and the
  name can collide with a personal skill.
- Recommended: A, because team consistency matters more than following upstream.
- Answer: A (D10).

## Round 2

### Q6 again. Block new documents outside an allowed list?

Evidence: the previous guard, run in a scratch repository, accepted a root to-do file, a versioned
plan file, a stray plans folder and a scratch folder, and refused an ordinary documentation file.

- A: block new Markdown files and agent scratch folders outside the allowed list. Stops junk before
  the main branch; existing documents are allowed at setup; occasional blocks and one config file.
- B: warn only, block only malformed loom documents. Never in the way; junk still gets in.
- C: check loom documents only. Simplest; does not solve the original complaint.
- Recommended: A, the only option that delivers a clean repository.
- Answer: A (D9).

### Q9. What happens to the previous remote repository?

- A: rename it and keep it private, create a new public one. Old history kept and not exposed.
- B: force push over it and make it public. Same repository; old history may leak and is hard to
  recover.
- C: use a new name and leave the old one. Safest; the name is lost.
- Recommended: A.
- Answer: B, adding that the old content could be removed entirely because it was no longer used.
  The method was settled in Q17.

### Q10. Which email do commits use?

- A: the GitHub noreply address, set for this repository. Less spam, still credited.
- B: the personal address. No setup; the address becomes public.
- Recommended: A, since changing it before the first commit is easy.
- Answer: A (D16).

### Q11. Is a replaced decision record kept?

- A: keep every record, mark it superseded with a link, and keep a short index of those in force.
- B: delete it, as upstream mattpocock/skills does. Clean folder; old reasons live only in Git.
- C: move it to an archive folder. Clear split; old links break.
- Recommended: A, for full history without cluttering an agent's context.
- Answer: B, adding that everything old could be deleted as the project was starting over, and that
  `loom-init` on the new repository would serve as the example for others. The question was unclear
  and was confirmed in Q16.

### Q12. How much does `loom-init` ask?

- A: two questions, harnesses and tickable extras, with CI and hook on and agent profiles off.
- B: two questions with nothing ticked. Imposes nothing; a repository may end up with no checks.
- C: one question per topic. Fine control; long.
- Recommended: A.
- Answer: A. "Wizard" was only a figure of speech: it should be a text interview with lettered
  choices, like grilling (D5).

### Q13. Does the first `loom-do` run tasks in parallel?

- A: one task at a time, one commit per task. Same on every harness; slower on large work.
- B: sequential by default, parallel where the harness can. Faster; behaviour differs.
- Recommended: A, since parallelism can be added later.
- Answer: A (D12).

### Q14. Are specs and tasks synced with an issue tracker?

- A: files only. Readable by any harness with no token; no board view.
- B: files first, with a one-way export to GitHub Issues. A board; more work.
- Recommended: A.
- Answer: A. The design was meant to reduce reliance on external tools; a later mode storing work in
  GitHub Issues or another task system would be interesting (D14).

### Q15. Who closes a work item?

- A: commit on a branch, ask before pushing and opening a pull request; a person merges. Always
  passes CI and review.
- B: ask, then merge locally. Fast for one person; bypasses CI.
- C: stop at the commit. Safest; more manual steps.
- Recommended: A; a repository without a remote stops at the commit.
- Answer: A (D13).

## Round 3

### Q16. Confirming Q11 for the new loom

- A: nothing old moves over, and the new loom keeps every decision, marking replaced ones.
- B: nothing old moves over, and the new loom also deletes replaced ones.
- Recommended: A, matching the goal of a recorded history.
- Answer: A (D11).

### Q17. How is the previous remote removed?

Evidence at the time: it had no pull requests, issues or forks; after a force push old commits might
stay reachable by their hashes for a while; the available token could not delete repositories.

- A: the maintainer deletes it in the GitHub settings page, then a new public repository is created
  under the same name. Cleanest; hard to undo.
- B: force push over it, delete the old branches and make it public. Mostly automatable; old commits
  might remain reachable.
- Recommended: A.
- Answer: A, and the maintainer reported having deleted it. This settles Q9 (D15).

## Decisions

| # | Question | Chosen | Round |
|---|---|---|---|
| D1 | Seven prefixed skills, only the setup skill listed | settled in the preceding conversation | before round 1 |
| D2 | Pack contents install into the repository | settled in the preceding conversation | before round 1 |
| D3 | Distribution | Q3 A: the skills CLI plus an own drift check | 1 |
| D4 | Harnesses | Q2 A: Claude Code, Codex, OpenCode | 1 |
| D5 | Setup interview | Q12 A: two questions in text, CI and hook on, profiles off | 2 |
| D6 | Agent profiles | Q4 C: optional, off by default, no model unless picked | 1 |
| D7 | Document language | Q5: English only | 1 |
| D8 | Validator runtime | Q7 A: Node | 1 |
| D9 | Stray files | Q6 A: block outside an allowed list | 2 |
| D10 | Grilling format | Q8 A: copied into loom-shape with attribution | 1 |
| D11 | Replaced decision records | Q16 A: keep all, mark superseded | 3 |
| D12 | Parallel work | Q13 A: one task at a time | 2 |
| D13 | Closing a work item | Q15 A: branch, ask before pushing, a person merges | 2 |
| D14 | Issue tracker | Q14 A: files only | 2 |
| D15 | Visibility and name | Q1 A: public from first push; Q17 A: same name after deletion | 1, 3 |
| D16 | Commit email | Q10 A: noreply address, set locally | 2 |
