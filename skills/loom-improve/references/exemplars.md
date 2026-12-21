# Exemplars

An exemplar is the one place to copy when the project makes another of the same kind: a feature, a route, a
screen, a job, an integration. A second one should be a matter of filling in, and removing one should be
clean.

## Pick the kind

Look for what the project has made at least twice, or what the goal or plan says it will make again. Take the
best existing one. Do not invent a framework for a kind that exists once and is not planned.

## Shape it

- One folder or module holds what belongs to the feature, its tests included, as far as the project's layout
  allows.
- It joins the program in few, named places, its registration points: a route table, a list, an index.
- Shared parts sit in the module that owns the idea; the feature imports them and they do not import it.
- What differs between instances is visible at the top: names, settings, the parts to fill in.

## Prove it

1. **Remove:** delete the exemplar and its registrations. The check passes, apart from its own tests, which
   went with it. Anything else that breaks is a hidden tie.
2. **Add:** list the places a new one touches. A surprise in that list is work to do.
3. **Copy:** give an agent that has not seen this conversation a request for a new one, the exemplar's path and
   the list. The check passes and the agent did not have to guess.

Run these on a throwaway copy, allowed as `../SKILL.md` says under its rules, never on the owner's tree: a fresh clone outside the project, not a worktree,
which shares the owner's remotes and branches. Remove the clone's remotes before anything else and copy no
secret file into it.

## Keep it

- Add to `AGENTS.md` one line that names the exemplar and its places. This line is part of the exemplar task.
- Where the project already has a way to forbid an import or a folder dependency, propose that rule as the
  project's own check.
- A scaffold or a generator is worth it only when new ones are made often and copying goes wrong; ask first. A
  way of working with several steps can become a project skill through `loom-skill-creator`.
