# Roadmap

Optional notes on what may come next. Status follows each row's Work and is written by hand.

Highest id used: R34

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
| R17 | Keep the owner's page current when two closed work branches merge on a hosting site | deferred | deferred |
| R18 | Run each Git flow that a task writes in a throwaway repository before the task closes | deferred | deferred |
| R22 | An optional skill that mirrors tasks to an issue tracker (GitHub first) and reads an issue as an order, added through loom-equip when needed | deferred | deferred |

## Notes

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

### R17

Two pull requests under `commit-branch` change the same generated page. A CI step or a merge driver
could rebuild it.

### R18

The faults of the upgrade, set-aside, resume and revert flows were once found only at the review,
because the task tests read the skill text.

A template repository for the Git tests was tried and not kept: 16 percent faster against a 20 percent
limit, with timings that varied as much. Measure three runs a side before trying it again.
