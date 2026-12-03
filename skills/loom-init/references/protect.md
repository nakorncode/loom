# Making the check binding

The local hook runs only in clones that enabled it, and an agent can edit the allowlist. Advise the
repository owner to do both on the hosting service; do neither yourself.

- **Branch protection** on the default branch: require pull requests and the `documents` check of the
  `loom` workflow.
- **Code owners**, with review by code owners required, for:

```
/.loom/                      @OWNER
/.github/workflows/loom.yml  @OWNER
/.github/CODEOWNERS          @OWNER
```

CI also adds a warning to any pull request that changes those files. The warning informs reviewers;
required review is what stops a bad change.
