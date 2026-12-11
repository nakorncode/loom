---
work_item: 20261211-0921-handoff-gitignore-and-prune-dropped
created: 2026-12-11T09:28+07:00
---

# Report: Keep dropped roadmap rows on prune, and keep handoff records out of commits

## Result

Pruning the roadmap no longer deletes a dropped row. The row moves to the `## Not doing` section with its
reason, and only finished (`done`) rows are removed. Handoff records are still written to `docs/handoff/` in
the same repository, but that folder is now listed in `.gitignore`, so a record cannot be committed by
accident. The handoff skill no longer asks whether to commit, and it deletes a record once the next session
has picked it up. Not done yet: the installed copies of these skills in other repositories, such as
`fivehearts`, still hold the old text until `loom-update` runs there. The Prune walk on a scratch copy of a
roadmap was not run; a person can check it.

## Try it

1. In the loom repository, run `git check-ignore -v docs/handoff/example.md`. You should see `.gitignore:1:docs/handoff/`.
2. Open `skills/loom-prune-roadmap/SKILL.md` and read Prune step 1. You should see that only `done` rows are removed, and that `dropped` rows move to `## Not doing`.
3. Run `node --test tests/*.test.mjs`. You should see `pass 86` and `fail 0`.

## Checked

- Prune walk on a scratch copy keeps the dropped row and its note, and removes only the done row: read, not walked on a scratch copy.
- `skills/loom-handoff/SKILL.md` writes to `docs/handoff/`, ensures `.gitignore` lists it, asks nothing about committing, and deletes the record after pickup: read.
- `git check-ignore -v docs/handoff/example.md` names `.gitignore` as the source: ran, printed `.gitignore:1:docs/handoff/`.
- The loom block in `AGENTS.md` and in its template carries `v:14`, and the two blocks differ only on the Finish mode line: ran, `diff` showed that one line.
- `skills/loom-init/SKILL.md` no longer keeps `docs/handoff/` with a `.gitkeep`: read.
- Decision `20261211-0921-handoff-records-gitignored` is `in-force` and names the decision it narrows: read.
- `node scripts/sync-skills.mjs` exits 0 and the copies match their sources: ran, `synced 16 skills`.
- `node --test tests/*.test.mjs` passes: ran, 86 tests, 86 pass, 0 fail.

## Unsure choices

None below 75 percent sure, and no decision was proposed. For information, the assistant took these
decisions, each at least 75 percent sure, and they are in the spec: after pickup the record is deleted (D5);
the loom block moves to `v:14` (D6); `loom-init` no longer keeps the handoff folder with a `.gitkeep` (D7).
If D5 is wrong, the cost is one lost temporary record. If D6 is wrong, installed repositories refresh the
block without a real change.

## Undo

Revert these commits, newest first, on `main`:

- `90e8d9a` fix: let a moved dropped row keep its work item id (review F1)
- `274c324` chore: sync the skill copies for the handoff and prune changes
- `fe33729` feat: gitignore handoff records and record the exception
- `08e3565` feat: mark handoff records temporary in the loom block
- `d8881b9` feat: keep handoff records temporary and gitignored
- `fcc0df2` fix: keep dropped roadmap rows when pruning
- `c1be2c5` docs: open work item 20261211-0921-handoff-gitignore-and-prune-dropped

## Needs you

- Walk the Prune steps by hand on a scratch copy of a roadmap that has one `done` row and one `dropped` row. Check that the dropped row and its note stay under `## Not doing` and that only the done row is removed.
- Run `loom-update` in each other repository that holds loom, such as `fivehearts`, so its installed copies pick up the new text.
- Push when you choose: `git push origin main`. Nothing has been pushed.

## Lessons

- A Prune step that moves a row must match the Change section of `loom-roadmap` word for word; the review caught a Work value that did not match.
- An acceptance item that asks for a hand walk on a scratch copy cannot be proven by an agent reading the text; write it as a check the suite or a command can run, or name it as a person item from the start.
