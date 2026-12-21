# Tools by language

Adapted from kucherenko/jscpd (MIT).
Adapted from samber/cc-skills-golang (MIT).

The project's own commands come first. A tool not already in the project is run without adding it to the
project's files; one that must be installed needs the owner. The `jscpd` commands below were run for this skill
with jscpd 5.4.4; the other tool commands were taken from their sources and not run. Check the tool's help when
one fails.

## Any language

| For | Command |
|---|---|
| hot spots | `git log`, as `survey.md` shows |
| copies | `npx jscpd --reporters ai --summary <path>`, leaving out vendored and generated folders |
| renamed copies | the same with `--ignore-identifiers --min-tokens 70` |

`npx` downloads the tool from the npm registry. Say so the first time in a run.

## TypeScript and JavaScript

| For | Use |
|---|---|
| types | the project's type check, such as `tsc --noEmit` |
| rename and move | the language server's rename and move, which updates imports |
| dead code | `npx jscpd --dead-code --reporters ai <path>`, then confirm each finding by search |

## Go

| For | Use |
|---|---|
| rename, extract, inline | `gopls`; a refused rename is a real clash, not a nuisance |
| one-pattern rewrite | `gofmt -r '<pattern> -> <replacement>'`, with `-d` to preview and `-w` to write, then `goimports` |
| checks | `go build ./...`, `go vet ./...`, `go test ./...`, with `-race` after concurrency changes |
| dead code | `deadcode`, which misses reflection |
| speed | `go test -bench . -count 10`, compared with `benchstat` |

Keep an alias at the old place when a type moves between packages. Accept interfaces where they are used and
return concrete types. Search struct tags and templates after a rename; the compiler does not.

## Other languages

Use the compiler or type check, the language server's rename, and the project's linter. Without such a tool,
and only where tests cover the lines (`safety-net.md`), change names by hand one symbol at a time, search for
every use, and run the check after each.
