---
work_item: 20261203-1023-lighter-validation
created: 2026-12-03T10:23:15+07:00
---

# Interview: lighter validation, focused on documents under docs/

Opening statement, translated from Thai: "I am thinking it would be good to make loom's rules
lighter, such as the file validation, and mainly cover creating `docs/*` there, requiring one
pattern so that information is easy to sort and search."

## Facts

| Fact | State | Source |
|---|---|---|
| The validator refuses Markdown anywhere in the repository unless it is built in or allowlisted | verified | `skills/loom-init/assets/validate.mjs`, `inspect` and `BUILT_IN` |
| It separately refuses scratch folders such as `plans/` and `.scratch/` | verified | `validate.mjs`, `ROOT_SCRATCH` and `ANY_SCRATCH` |
| Inside the loom folders it checks names, frontmatter, sections, status values, task evidence, blocker cycles, overlapping `owns`, review before done, the decision index and the roadmap | verified | `validate.mjs`, `inspect` and `roadmapRows` |
| It also compares skill copies with each other and with `skills-lock.json`; `equip.mjs check` does not compare hashes | verified | `validate.mjs`, `checkSkillCopies`; `skills/loom-equip/scripts/equip.mjs`, `check` |
| Ordinary files added after setup are refused in monorepo, open-source and docs-tree shapes | verified | research `20261203-1015-loom-init-project-fit` |
| Refusing stray files is a decision in force, and stray files were the original complaint | verified | decision `20261203-0944-one-node-validator-with-an-allowlist` |
| Setup turns the CI check and the commit hook on by default | verified | `skills/loom-init/SKILL.md` |
| The local Markdown tracker of mattpocock/skills writes specs and tickets under `.scratch/<feature>/` | verified | https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/setup-matt-pocock-skills/issue-tracker-local.md |
| Its `grill-with-docs` runs `domain-modeling`, which writes decision records under `docs/adr/` | verified | upstream `grill-with-docs/SKILL.md`; installed copy of `domain-modeling/SKILL.md` |
| Other workflows keep files in a root `plans/` folder | unverified | survey the workflows contributors actually use |
| The loom workflow runs on both `push` and `pull_request`, so a push to a pull request branch of the same repository starts two runs | verified | `skills/loom-init/templates/loom.yml`; the two runs follow from GitHub's event triggers |
| Standard GitHub-hosted runners are free for public repositories; private ones draw on an included allowance, each job rounded up to a whole minute | verified | https://docs.github.com/en/billing/concepts/product-billing/github-actions, https://docs.github.com/en/billing/reference/actions-runner-pricing |
| The check took 0.2 seconds on this repository | verified | `time node .loom/validate.mjs check` on 2026-12-03 |

## Rounds

### Round 1

**Q1. Check file placement only inside the folders loom owns?**
- A: only `docs/work`, `docs/decisions`, `docs/research`, `docs/handoff` and `docs/ROADMAP.md`; all
  other files, including other `docs/` folders, are free.
- B: all of `docs/` must follow the loom layout or be allowlisted; files outside `docs/` are free.
- C: keep refusing stray Markdown everywhere and add allowlist packs.
- Recommended: A.
- Answer: A

**Q2. Keep the content checks that protect sorting, searching and proof of done, and drop the rest?**
- A: keep file naming, required frontmatter, status values, superseded links, the decision index, the
  roadmap, task evidence and review before done; drop required sections, source columns, the code
  block ban in specs, blocker cycles and `owns` overlap.
- B: naming and frontmatter only.
- C: keep every current content check.
- Recommended: A.
- Answer: A

**Q3. Stop refusing scratch folders?**
- A: drop the check.
- B: keep it.
- Recommended: A.
- Answer: interested in A, but asked whether the scratch names would catch people using `grill-with-docs`, and whether `plans` could catch another workflow mixed into the same project; asked what to do. Open, asked again in round 2.

**Q4. Keep the skill copy drift check in the validator?**
- A: keep it; it applies only to repository skills.
- B: remove it, or move it into `loom-equip check`.
- Recommended: A.
- Answer: A

### Round 2

**Q3 again. Stop refusing scratch folders?**
- A: drop the check entirely.
- B: keep it, and let setup allowlist folders another workflow already uses.
- C: report them as a warning that never fails.
- Recommended: A.
- Answer: A

**Q5. Keep the allowlist, only for foreign files inside loom folders?**
- A: keep it; setup records existing files in those folders that do not follow the pattern.
- B: remove it; the validator ignores any file whose name does not follow the pattern.
- C: remove it; existing files must be renamed or moved.
- Recommended: A.
- Answer: A

**Q6. Keep telling agents not to scatter planning notes, as guidance without enforcement?**
- A: yes, limited to loom's own work: its notes stay in the work item, and other tools' files are
  left alone.
- B: remove the guidance.
- Recommended: A.
- Answer: A

**Q7. Keep the CI check and the commit hook on by default?**
- A: both on.
- B: CI on, hook off.
- C: both off.
- Recommended: B.
- Answer: asked for more detail before choosing. Open.

### Round 3

**Q7 again.** Added option D: hook on, CI off. Recommended: D.
- Answer: D. "CI is better left to them to set up, or init could have a mode that enables it for the
  CI of various providers, only with the CI check disabled by default."

**Q8. Ship an opt-in CI template for GitHub only, and document the command for other providers?**
- A: GitHub template only, opt-in; for other providers setup prints the command to add.
- B: opt-in templates for GitHub and GitLab, others get the command.
- C: no template; setup only prints the command.
- Recommended: A.
- Answer: B, "but CI use need not be tested yet; having it there is good enough".

**Q9. Give branch protection advice only when CI is enabled, with its plan and team size limits?**
- A: yes; state that private repositories need a paid GitHub plan for it and that a lone maintainer
  cannot approve their own pull request.
- B: remove the advice and its reference file.
- C: keep printing it always, unchanged.
- Recommended: A.
- Answer: A

### Round 4

**Q10. Run the opt-in CI only on pull requests and on pushes to the default branch?**
- A: yes, with no path filter.
- B: pull requests only.
- C: every push and pull request, as now.
- Recommended: A.
- Answer: A

**Q11. Write the GitLab job to its own file and leave `.gitlab-ci.yml` to the owner?**
- A: write a loom file and print the `include` lines to add.
- B: A, and create `.gitlab-ci.yml` holding the include when the repository has none.
- C: append to an existing `.gitlab-ci.yml`.
- Recommended: B.
- Answer: B

### Round 5

The user asked whether `loom-init` will have presets, which ones, and invited better names or other
presets.

**Q12. Offer three presets named after how strictly documents are checked?**
- A: `minimal` (hook off, CI off), `standard` (hook on, CI off, default) and `enforced` (hook on,
  CI on for a chosen provider, with the protection advice). They replace the extras question; any
  single value can still be changed, and agent profiles stay a separate extra.
- B: presets named after project types, such as solo, team and open source.
- C: no presets; keep asking about each extra.
- Recommended: A.
- Answer: C, "no presets then". The reply labelled it Q13; Q12 was the only open question.

## Decisions

| # | Question | Chosen | Round |
|---|---|---|---|
| D1 | Where file placement is checked | Q1 A: only the folders loom owns | 1 |
| D2 | Which content checks remain | Q2 A: naming, frontmatter, status, superseded links, index, roadmap, task evidence, review before done | 1 |
| D3 | Skill copy drift check | Q4 A: stays in the validator | 1 |
| D4 | Scratch folders | Q3 A: drop the check | 2 |
| D5 | Allowlist | Q5 A: keep it for foreign files inside loom folders; setup records existing ones | 2 |
| D6 | Guidance to agents | Q6 A: keep it, limited to loom's own work | 2 |
| D7 | Default checks | Q7 D: commit hook on, CI off; CI is opt-in, possibly for other providers | 3 |
| D8 | CI providers | Q8 B: opt-in templates for GitHub and GitLab, the command for others; running them in CI need not be tested yet | 3 |
| D9 | Branch protection advice | Q9 A: only when CI is enabled, with the plan and lone maintainer limits | 3 |
| D10 | CI triggers | Q10 A: pull or merge requests and pushes to the default branch, no path filter | 4 |
| D11 | GitLab files | Q11 B: a loom file; create `.gitlab-ci.yml` with the include only when there is none | 4 |
| D12 | Presets | Q12 C: no presets; setup keeps asking about each extra | 5 |
