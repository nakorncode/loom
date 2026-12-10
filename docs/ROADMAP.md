# Roadmap

Optional notes on what may come next. Status follows each row's Work and is written by hand.

Highest id used: R49

## Alpha to release

| ID | Item | Work | Status |
|---|---|---|---|
| R35 | Try loom from a local clone on real work and fix what gets in the way | none | not started |
| R36 | Cut a first beta | none | not started |
| R37 | Release the first stable version | none | not started |

## Later

| ID | Item | Work | Status |
|---|---|---|---|
| R38 | Report which repositories are behind with a read-only script in loom | none | not started |

## Autopilot first

| ID | Item | Work | Status |
|---|---|---|---|
| R40 | Let the owner's order grant consent to change the loom block, and ask only when it does not | 20261208-2028-owner-order-consent | done |
| R41 | Check the registration points of a change while writing the spec, before any task runs | 20261208-2130-registration-points-in-spec | done |
| R42 | Mark the decisions of an unanswered interview round as proposed, not assistant | 20261208-2210-unanswered-round-proposed | done |
| R43 | Make the /goal line optional, since the owner has to type it | 20261208-2310-goal-line-optional | done |
| R47 | Run research for the facts a decision rests on, as the interview does | 20261208-2340-research-for-decision-facts | done |

## Lighter verification

| ID | Item | Work | Status |
|---|---|---|---|
| R44 | Keep the structural checks, drop the wording tests, and replace the test-command rule in AGENTS.md by a decision | 20261209-0917-test-suite-decision | done |
| R45 | Add a note level below proposed for choices that bind nothing else | 20261208-2350-note-level-below-proposed | done |

## Handoff

| ID | Item | Work | Status |
|---|---|---|---|
| R46 | A handoff names its target repository, and its receiver checks the claims it makes about loom skills | 20261208-2048-handoff-names-target | done |

## Orders

| ID | Item | Work | Status |
|---|---|---|---|
| R39 | Build the loom-retro skill from the retro handoff | 20261208-1953-loom-retro-skill | done |
| R48 | Write the questions file of a closed work item as the table that loom-review-proposed reads | 20261209-0820-questions-table-format | done |
| R49 | Let loom-guide offer loom-retro as an alternative once the repository holds decisions | 20261209-0842-guide-suggests-retro | done |

## Notes

### R39

Consent: the loom block of the instruction file may change.

### R40

Blocks R39: the set-aside item waits for this consent. Until it exists, each run that changes a block needs
the owner's yes.

### R44

Decided and done. The decision is `docs/decisions/20261209-0951-test-command-and-ci.md`: it says which tests
the suite keeps and what CI runs on every push to main and on every pull request.

### R38

Start when several repositories use loom. The script stays in loom, is installed nowhere and changes no
repository; updating one is still a `loom-update` run when work starts there.

### R35

Write down each problem as it is met, in this file or in a work item. Count a work item only when it was
real work, not a rehearsal.

Met and fixed on 2026-12-07, running `loom-init` again in capslang: it asked both questions again,
reused the first setup's commit subject and welcome, and advised removing the linked personal skills.
Watch the next rerun to see that the fix holds.

### R36

Start when all of these hold:

- five real work items closed with loom, in at least two repositories;
- two weeks in a row with no change to a document format or a skill name;
- setup run from nothing in an empty repository and in an existing one;
- no known fault that loses or overwrites files.

A beta means releasing again, so it needs a new decision that replaces
`20261207-1540-local-alpha-without-releases`.

### R37

Start when all of these hold:

- a month of the beta with no breaking change;
- at least one run with a model in a second harness, or the README says that only Claude Code is
  supported;
- one person other than the owner set loom up from the README alone.

`1.0.0`, `1.1.0` and `2.0.0` were used on npm and cannot be published there again: choose another number
or another package name.
