import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Skill text is read with CRLF turned into LF and whitespace collapsed, so wrapped lines match.
const root = fileURLToPath(new URL('..', import.meta.url));
const text = (name) => readFileSync(join(root, 'skills', name, 'SKILL.md'), 'utf8')
  .replace(/\r\n/g, '\n').replace(/\s+/g, ' ');
// A missing template reads as empty text, so its tests fail on their own assertions.
const rawTemplate = (name) => {
  const path = join(root, 'skills', name);
  return existsSync(path) ? readFileSync(path, 'utf8').replace(/\r\n/g, '\n') : '';
};

const review = text('loom-review');
const implement = text('loom-implement');
const proposed = text('loom-review-proposed');
const reviewTemplate = rawTemplate('loom-implement/templates/review.md');
const reportTemplate = rawTemplate('loom-implement/templates/report.md');

const SECTIONS = ['Result', 'Try it', 'Checked', 'Unsure choices', 'Undo', 'Needs you', 'Lessons'];
const PROOF_HEADER = '| Acceptance | Proof | How |';

/** The position of a phrase in a text; fails the test when the phrase is missing. */
function at(source, phrase) {
  const index = source.indexOf(phrase);
  assert.ok(index >= 0, `missing: ${phrase}`);
  return index;
}

/** The level-two headings of a markdown text, outside code fences. */
function headings(markdown) {
  const found = [];
  let fence = false;
  for (const line of markdown.split('\n')) {
    if (/^\s*(`{3,}|~{3,})/.test(line)) fence = !fence;
    else if (!fence && line.startsWith('## ')) found.push(line.slice(3).trim());
  }
  return found;
}

test('the review gives every acceptance item one of the labels ran, read and person', () => {
  assert.match(review, /`ran`: proven by running it in this review/);
  assert.match(review, /`read`: checked by reading only\./);
  assert.match(review, /`person`: still needs a person to check it\./);
});

test('the review never labels an unrun item ran', () => {
  assert.match(review, /Never label an item `ran` that was not run\./);
});

test('a person item stays unticked, is not reported as proven and does not block the verdict', () => {
  assert.match(review, /A `person` item stays unticked, is not reported as proven, and does not by itself block the verdict\./);
});

test('the report template has the fixed level-two headings in order, and no other', () => {
  assert.deepEqual(headings(reportTemplate), SECTIONS);
});

test('the report template has the frontmatter, a title and one Checked line per acceptance item', () => {
  assert.match(reportTemplate, /^---\nwork_item: <work item id>\ncreated: <ISO 8601 with offset/);
  assert.match(reportTemplate, /\n# Report: </);
  assert.match(reportTemplate, /^- <acceptance item, as written in the spec>: <ran, read or person>, /m);
});

test('the review template has the proof table between Checked and Findings', () => {
  const order = headings(reviewTemplate);
  assert.deepEqual(order, ['Checked', 'Proof', 'Findings', 'Accepted debt']);
  assert.ok(reviewTemplate.includes(`${PROOF_HEADER}\n|---|---|---|\n`), 'proof table header');
});

test('the review record writes the proof table with one row per acceptance item', () => {
  assert.match(review, /then `## Proof` with the table `Acceptance \| Proof \| How`, one row per acceptance item/);
});

test('closing writes the report, the questions file and the close commit, in that order', () => {
  const steps = [
    '1. Write `docs/work/<id>/report.md`',
    '2. When the spec holds a decision row with a source starting with `proposed`, write',
    '3. Set the spec `status: done`',
    '4. Delete the interview, the task files and the review file.',
    '5. Commit all of it as `docs: close <id>`',
  ];
  let last = -1;
  for (const step of steps) {
    const index = at(implement, step);
    assert.ok(index > last, `out of order: ${step}`);
    last = index;
  }
});

test('closing summarises the report in chat with its path', () => {
  assert.match(implement, /give its path, `docs\/work\/<id>\/report\.md`, and summarise it in chat in the user's language/);
});

test('the report template asks for plain words, how to try the work, labelled proof and every command the owner runs', () => {
  assert.match(reportTemplate, /Plain words for an owner who does not read the code/);
  assert.match(reportTemplate, /Numbered steps the owner can follow without reading the code/);
  assert.match(reportTemplate, /one line for each acceptance item/);
  assert.match(reportTemplate, /Every item labelled person, and every command the owner has to run/);
  assert.match(reportTemplate, /what it costs if it is wrong/);
});

test('without an interview the work item stays delegated while it is implemented', () => {
  assert.match(implement, /A work item without an `interview\.md` stays delegated while it is implemented: its open choices are settled under section 3, step 2/);
});

test('without an interview a less sure choice is recorded as proposed and the run goes on', () => {
  assert.match(implement, /[Ll]ess sure, and there is no `interview\.md`: record it as a row with a source starting with `proposed` in the same table, and go on/);
  assert.match(implement, /a choice you are less than 75 percent sure of, only in a work item with an `interview\.md`/);
});

test('a questions file with the proposed rows and their Commits line is written at close', () => {
  assert.match(implement, /When the spec holds a decision row with a source starting with `proposed`, write `docs\/work\/<id>\/questions\.md`/);
  assert.match(implement, /the line `Commits:` followed by the commits of this work item from `git log`/);
});

test('the questions file is one table with the columns Decision, Work and Status, and each row is open', () => {
  assert.match(implement, /as one table with the columns `Decision \| Work \| Status`, one row for each such decision with the status `open`/);
});

test('loom-review-proposed says that a noted choice is not reviewed there', () => {
  assert.match(proposed, /A choice that binds nothing else is recorded as `noted` instead, and is not reviewed\s+here/);
});

test('the review of proposed decisions says that loom-implement writes the questions file and that it still does not', () => {
  assert.match(proposed, /It does not create `questions\.md`: loom-implement writes it when a work item with `proposed` rows closes, under autopilot too\./);
});

test('a revert that removes the spec also removes the questions file', () => {
  assert.match(proposed, /When the work item folder no longer holds `spec\.md` after the reverts, remove its `questions\.md` with `git rm`/);
});

test('a revert stops at any conflict other than a text conflict between separate hunks', () => {
  assert.match(proposed, /Any other conflict, such as overlapping hunks, a binary file or a modified file that the other side deleted, stops the revert: report it and do not force through it\./);
  assert.doesNotMatch(proposed, /Stop at the first other conflict/);
});

test('a revert resolves a conflict between changes that do not overlap, such as neighbouring roadmap rows', () => {
  assert.match(proposed, /Resolve a conflict only when it is a text conflict in which the two sides change different lines or hunks, with no overlap/);
  assert.match(proposed, /as when a later work item changed the roadmap row next to the reverted one; then `git add` the file\./);
});

test('a revert removes questions.md before continuing when the revert removes the spec', () => {
  assert.match(proposed, /When this revert removes the item's `spec\.md`, remove its `questions\.md` with `git rm` before `git revert --continue`/);
  assert.match(proposed, /remove its `questions\.md` with `git rm` when that file is still there/);
});

test('the summary lists the assistant and proposed decisions and may offer loom-review-proposed', () => {
  assert.match(implement, /List every decision with the source `assistant`, and every decision with a source starting with `proposed`/);
  assert.match(implement, /`loom-review-proposed <id>` may be one of the alternatives in Next step/);
});

test('the report template uses no HTML comment', () => {
  assert.doesNotMatch(reportTemplate, /<!--/);
});

test('loom-review chooses a light or deep depth and records it, and loom-implement starts the readers', () => {
  assert.match(review, /A task that owns only Markdown, other documents or generated copies of skill text does not count\./);
  assert.match(review, /No sub-agent starts another, so the caller starts all of them/);
  assert.match(review, /`## Checked` with a Depth line/);
  assert.match(reviewTemplate, /- Depth: /);
  assert.match(implement, /For a deep review, start its two read-only readers \(Standards with the smell baseline, and Spec\) in one message/);
});

test('the smell baseline lists twelve smells and a smell finding is minor', () => {
  const smells = rawTemplate('loom-review/references/smells.md');
  assert.equal(smells.split('\n').filter((line) => /^\d+\. /.test(line)).length, 12);
  assert.match(smells, /a finding about one is `minor`/);
  assert.match(review, /references\/smells\.md/);
});
