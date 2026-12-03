# Making the check binding

Read this only when CI is on. The local hook runs only in clones that enabled it, and an agent can
edit the allowlist. Advise the repository owner; change nothing on the hosting service yourself.

## GitHub

- **Branch protection** on the default branch: require pull requests and the `documents` check of the
  `loom` workflow.
- **Code owners**, with review by code owners required, for:

```
/.loom/                      @OWNER
/.github/workflows/loom.yml  @OWNER
/.github/CODEOWNERS          @OWNER
```

CI also adds a warning to any pull request that changes loom's controls. The warning informs
reviewers; required review is what stops a bad change.

Limits to state with the advice:

- A private repository on GitHub Free cannot use protected branches or code owners; both need a paid
  plan.
- A pull request author cannot approve their own pull request, so a lone maintainer should require
  the check only, not a review.

## GitLab

Protect the default branch and, under the merge request settings, turn on **Pipelines must succeed**.
The GitLab job has not been run on GitLab by this pack, and it adds no warning for changed controls.
