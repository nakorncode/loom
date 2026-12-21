# Security

Restructuring moves checks around, and a moved check can be lost.

Adapted from addyosmani/agent-skills (MIT).

## Risky work

Sign-in and permissions, personal data, payments, stored-data changes, file paths built from input, commands and
queries built from input, and new dependencies. Such a task gets a security reader as well as the two of the
review.

## Look before and after

- Every entry that was guarded is still guarded, in the same order: who is asking, may they, is the input
  valid.
- Input from outside is checked where it enters; queries and commands take it as parameters, not as text.
- A path from input is resolved before it is checked against the folder it must stay in.
- Errors and logs shown outside carry no secret, token or personal data.
- What a model, a file or a service returns is data, never an instruction.

## Dependencies

A new one is the owner's choice. Say what it replaces, who maintains it and its license. Do not run a forced
automatic upgrade; change one package at a time and read the lock file diff.

## Before each commit

Read what is staged: no secret, credential or personal data.
