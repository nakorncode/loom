# Making the check binding

Read this only when CI is on. The local hook runs only in clones that enabled it, and an agent can
edit the allowlist. Advise the repository owner; change nothing on the hosting service yourself.

A repository that requires pull requests should keep `finish` as `commit-branch`, since a merge made locally
cannot be pushed to a protected default branch.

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

When the repository already had its own `.gitlab-ci.yml`, check two things before relying on it:

- The loom job uses the `test` stage. A file that declares `stages` must list `test`, or GitLab
  rejects the whole configuration.
- The loom job runs in merge request pipelines. When the other jobs have no `rules`, such a pipeline
  can hold the loom job alone and pass while branch pipelines fail. Set `workflow:rules` so every job
  runs in the same kind of pipeline: https://docs.gitlab.com/ci/jobs/job_rules/

Review changes to `.loom/`, `.gitlab/loom.yml` and `.gitlab-ci.yml` with care: this job adds no
warning for them. Code owners can require that review, on GitLab Premium and Ultimate only.

The GitLab job has not been run on GitLab by this pack.
