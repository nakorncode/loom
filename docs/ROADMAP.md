# Roadmap

Optional notes on what may come next. Status is written by `node .loom/validate.mjs roadmap`.

Highest id used: R8

## First release

| ID | Item | Work | Status |
|---|---|---|---|
| R1 | Clearer skill names, a roadmap, one sync command and the pre-release fixes | 20261203-0916-rename-sync-roadmap | done |
| R4 | Make the roadmap an optional notebook that can reject and remove plans | 20261203-1007-optional-roadmap | done |
| R6 | README content and credits for adapted work | 20261203-1412-readme-and-credits | in progress |
| R2 | Publish loom and install it from GitHub, then close the build work item | 20261203-0801-build-loom | in progress |
| R5 | A roadmap "next" mode that recommends which item to interview and the command to run | none | not started |

## Website

| ID | Item | Work | Status |
|---|---|---|---|
| R7 | A single static page: design, before and after graphic, SEO and natural copy | none | not started |
| R8 | Deploy the page to Cloudflare Pages at loom.nakorncode.com from GitHub Actions | none | not started |

## Later

| ID | Item | Work | Status |
|---|---|---|---|
| R3 | Run the skills with a model in Codex and OpenCode | deferred | deferred |

## Notes

### R2

Installation goes through `npx skills add nakorncode/loom`, which reads from GitHub, so no npm
package is planned. The unscoped name `loom` is already taken on npm.

### R3

Closed for now because there is no access to those harnesses. Their support follows documentation.

### R5

Proposed as a mode of `loom-roadmap`, not a tenth skill.

### R6

Credit mattpocock/skills (MIT) as the source of adapted material. Tools that were only surveyed may
be thanked separately and are not listed as sources.

### R7

Find skills for page design, SEO and natural writing through `loom-equip` during the interview.

### R8

`nakorncode.com` already uses Cloudflare name servers. CI needs the secrets `CLOUDFLARE_API_TOKEN`
and `CLOUDFLARE_ACCOUNT_ID`. Compare Pages with Workers static assets before deciding.
