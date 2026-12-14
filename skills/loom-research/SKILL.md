---
name: loom-research
description: Investigate one question against primary sources and save what was found in the project. Use when a decision waits on facts, on how a tool behaves or on a comparison, or when the owner asks to look something up and keep it.
license: MIT
---

# loom-research

One question per record. Talk in the primary language; the record is English.

Adapted from mattpocock/skills (MIT).

1. State the question and what waits on it. Check `docs/research/` for a current record that already
   answers it.
2. Gather from primary sources: official documentation, source code, a command you run. A sub-agent may do
   the reading: first a profile the owner or the project configured that fits research, otherwise a general
   one with its role stated. Read a source small enough to finish directly yourself. When the harness can
   run a sub-agent in the background, start the reading there and go on with other work.
3. Write `docs/research/<YYYYMMDD-HHmm-slug>.md` from `templates/research.md` beside this file. It is done
   when every finding is `verified` with its source, or `unverified` with what would settle it, and the
   answer claims no more than the verified findings support.
4. When it replaces an older record, restate in the new one what still holds and delete the older file in
   the same commit.
5. Commit the record and push when there is a remote.
6. Give the answer in a few plain lines with the file path.

## End

Recommend what the answer unblocks: `loom-do`, `loom-interview` or `loom-plan`.
