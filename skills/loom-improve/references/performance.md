# Performance

Adapted from addyosmani/agent-skills (MIT).
Adapted from samber/cc-skills-golang (MIT).

Speed is work only when something is measurably slow or a stated limit is missed. Restructuring is not a speed
change; keep them in separate tasks.

1. **Measure** with one repeatable command, several runs, and note the spread.
2. **Find** where the time goes with a profiler, a trace or a query plan. Do not guess.
3. **Change one thing.**
4. **Measure again the same way.** Keep it only when the gain is larger than the spread and the checks pass.
   A change that shows nothing is undone.
5. **Write it down**, undone attempts too, in the work file, so that they are not tried again.

Usual causes, to confirm and not to assume: a query or request inside a loop; a list with no limit; work
repeated on every call or render; a query that cannot use its index; waiting one by one for things that do not
depend on each other.

An index or a cache has a cost. Add an index only when the query plan changes because of it. A cache needs
every input in its key, a stated way to go stale, and never holds what must be fresh, such as permissions or
balances.
