# Roadmap

Optional notes on what may come next. Status follows each row's Work and is written by hand.

Highest id used: R37

## Alpha to release

| ID | Item | Work | Status |
|---|---|---|---|
| R35 | Try loom from a local clone on real work and fix what gets in the way | none | not started |
| R36 | Cut a first beta | none | not started |
| R37 | Release the first stable version | none | not started |

## Later

| ID | Item | Work | Status |
|---|---|---|---|
| R3 | Run the skills with a model in Codex and OpenCode | deferred | deferred |
| R7 | A single static page: design, before and after graphic, SEO and natural copy | deferred | deferred |
| R8 | Deploy the page to Cloudflare Pages at loom.nakorncode.com from GitHub Actions | deferred | deferred |
| R12 | A retrospective step that turns the mistakes of a session into checks or standards | deferred | deferred |
| R14 | A standards file that setup can seed and the review reads | deferred | deferred |
| R15 | An outer runner script that keeps a long autopilot run going in any harness | deferred | deferred |
| R16 | An optional guard hook against destructive commands | deferred | deferred |
| R18 | Run each Git flow that a task writes in a throwaway repository before the task closes | deferred | deferred |
| R22 | An optional skill that mirrors tasks to an issue tracker (GitHub first) and reads an issue as an order, added through loom-equip when needed | deferred | deferred |

## Notes

### R35

Write down each problem as it is met, in this file or in a work item. Count a work item only when it was
real work, not a rehearsal.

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
- at least one run with a model in a second harness (R3), or the README says that only Claude Code is
  supported;
- one person other than the owner set loom up from the README alone.

`1.0.0`, `1.1.0` and `2.0.0` were used on npm and cannot be published there again: choose another number
or another package name.

### R3

Closed for now because there is no access to those harnesses. Their support follows documentation.

### R7

Find skills for page design, SEO and natural writing through `loom-equip` during the interview.

### R8

`nakorncode.com` already uses Cloudflare name servers. CI needs the secrets `CLOUDFLARE_API_TOKEN`
and `CLOUDFLARE_ACCOUNT_ID`. Compare Pages with Workers static assets before deciding.

### R12

R12 and R14 were put off because they do not change how an order is given or judged.

### R15

Resuming from files comes first. A script waits until the harnesses have been tried.

### R18

The faults of the set-aside, resume and revert flows were once found only at the review,
because the task tests read the skill text.

A template repository for the Git tests was tried and not kept: 16 percent faster against a 20 percent
limit, with timings that varied as much. Measure three runs a side before trying it again.
