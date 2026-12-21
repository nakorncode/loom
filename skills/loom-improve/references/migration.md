# Wide changes

For a change too big to land green in one step.

Adapted from samber/cc-skills-golang (MIT).
Adapted from mattpocock/skills (MIT).
Adapted from addyosmani/agent-skills (MIT).
Adapted from wondelai/skills (MIT).

## Map it first

List every use: references, call sites, configuration, stored data, documents, and names inside strings. Make
one row per step: the change, the files, the risk, and whether it is structure or behavior. Steps that share a
file or a symbol run one after another; a rename across the workspace runs alone.

When you cannot see the order, try the change on a throwaway copy (`../SKILL.md` says when one may be made),
note what breaks, and do the leaves first. Trying it in the owner's tree and undoing it can throw away uncommitted work.

## Expand, move, contract

1. Add the new form beside the old.
2. Move users in batches, each leaving the check green.
3. Delete the old form when nothing uses it, checked by search and not by memory.

For a moved type, an alias at the old place lets callers move one at a time.

## Larger replacements

- **Behind an interface:** put one in front of the old part, move callers to it, build the new part behind it,
  switch, then delete the old part and the interface if nothing else needs it.
- **Beside the old:** send a little work to the new part, then more, until the old one gets none.

## Stored data

Add before removing; never rename in place. Write to both, copy old rows in batches, move reads, then stop
writing the old and drop it in a later release. Every step before the drop can be undone. Running any of it
on real data is the owner's decision.

## Mechanical changes

Use the least powerful tool that does the job, as `languages.md` lists: the editor's rename, then a rewrite
rule that understands the language, then a codemod. Do not edit structure with plain text replacement. Read the
diff of every tool run; extraction tools can lose comments.

A temporary marker in code for a step still to come is searched for and removed before the work closes.
