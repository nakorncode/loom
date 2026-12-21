# Contracts

Adapted from addyosmani/agent-skills (MIT).
Adapted from samber/cc-skills-golang (MIT).
Adapted from cursor/plugins ideas, written anew.

## Make the shape say what is true

A loose type, an optional field that is always there, a cast or a silent fallback usually hides a rule nobody
wrote down. Make the rule part of the type and the branches below it often disappear. States that cannot occur
should not be expressible.

## Check once, where it enters

Check input from users, files, environment and other services where it arrives, then trust it inside. Remove
repeated checks between internal functions only after the boundary check exists and is tested.

## One way for each thing

One error shape, one way to page a list, one name for one idea across the whole interface.

## Change what others depend on

Anything a caller can observe, including order, messages and timing, may be relied on. Any change to an
interface others use is asked first, as `../SKILL.md` says under Autonomy. Propose an addition rather than an
alteration: a new optional field, a new function beside the old. To change an existing one, follow expand and
contract in `migration.md`.

Operations that change state and may be retried need a way to happen once; adding one changes behavior, so
report it rather than add it while restructuring.
