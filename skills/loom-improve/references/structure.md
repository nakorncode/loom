# Structure

Adapted from mattpocock/skills (MIT).
Adapted from wondelai/skills (MIT).

## Words

A **module** is anything with an interface and an inside: a function, a file, a package, a feature. Its
**interface** is everything a caller must know: types, order of calls, errors, configuration. It is **deep**
when much happens behind a small interface and **shallow** when the interface is nearly as large as the
inside. A **seam** is a place where behavior can be replaced without editing there.

## Judge a module

- **Deletion test:** imagine it gone, its callers doing the work. If complexity vanishes, it was a
  pass-through: inline it. If the same complexity appears in several callers, it earns its place.
- The interface is where tests go. Wanting to test past it means the shape is wrong.
- Move behavior to the data it uses: ask which module must change when that data changes.
- One change forcing edits in many modules: gather it into one. One module edited for unrelated reasons: split
  it. These are opposite fixes; name which one you see.
- A module that mostly forwards calls goes. A name such as manager, helper or util usually hides two or three
  modules or none.

## Seams and dependencies

Add an interface when two adapters exist, usually real and test, or when `docs/GOAL.md` or the plan names a
second consumer. With one and no plan, call the thing directly and, if the need was argued, note why not. An
interface made to turn a wrong arrow or to break a ring (below) meets this through its test adapter; write
that adapter with it.

| The dependency is | Then |
|---|---|
| pure computation or memory | merge freely and test through the new interface |
| something with a local stand-in, such as a database | test with the stand-in; no new interface |
| a service of this project across a network | an interface owned by the caller, a real and an in-memory adapter |
| a third party | the same, named in the project's words, not the vendor's |

Take the lightest boundary that does the job: none; one function or facade in front; a function passed in; an
interface in the same module; an interface with separate real and test packages.

Wrap what has effects, such as network, disk, clock, randomness and framework calls, when a test or a second
consumer needs it. Leave the standard library and pure functions bare.

## Direction

Business rules do not import the framework, database or vendor. Check it by searching the inner modules'
imports. To turn a wrong arrow: define the interface beside the rules, move the implementation outward, and
connect the two where the program starts. Only that place knows the concrete parts. Data that crosses is
plain values, not database rows or request objects.

Modules must not import each other in a ring. Break one in this order: an interface owned by the consumer; a
small shared module both use; merging the two when they are one idea.

A project of a few files needs no layers. Add structure that the size and the plan call for.

## Folders

Follow what the project does. With no convention, keep together what changes together, so that one feature can
be read and removed in one place.

## Design it twice

For an interface that many callers will use, give three agents the same facts and one aim each: the fewest
entry points; the easiest common case; room for the planned second use. Each returns the interface, a usage
example, what it hides and what it costs. Compare by depth, where change will land and where the seam sits.
Choose, or combine, and record why in the work file.
