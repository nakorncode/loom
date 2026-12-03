---
id: 01
status: done
blocked_by: []
owns: [src/greet.js]
verify: node src/greet.js --name Ada
---

# Add the name flag

## Goal

The command greets the given name.

## Acceptance

- [x] The greeting contains the name.

## Evidence

```
$ node src/greet.js --name Ada
Hello, Ada
exit 0
```
