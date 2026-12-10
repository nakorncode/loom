---
id: 20261210-0844-skills-cli-two-listed-skills
created: 2026-12-10T08:44:00+07:00
work_item: 20261210-0844-loom-update-skill
status: current
superseded_by: none
---

# What does the global install do when the pack lists two skills?

## Question

Does the pack's install command put both `loom-init` and a second listed skill on a person's machine? The
choice of a separate `loom-update` waits on it.

## Answer

Yes. With the global and yes flags, version 1.10.0 of the CLI installs every listed skill and none of the
internal ones. Without the yes flag a person is shown a choice.

## Findings

| Finding | State | Source |
|---|---|---|
| Listing the pack shows each skill that is not marked internal | verified | `skills add <copy of the pack> --list` with a probe `loom-update`, which showed `loom-init` and `loom-update` |
| `skills add <source> -g -y -a claude-code` installs both and no internal skill | verified | run with the home folder pointed at an empty temporary folder, then the installed files were listed |
| `--skill loom-init loom-update -g -y` installs the same two | verified | same method |
| The same holds when the source is the GitHub repository | unverified | run the install command after the change is pushed |

## Sources

- The `skills` CLI, version 1.10.0, run on Windows.
