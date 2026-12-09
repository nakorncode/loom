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
const reviewTemplate = rawTemplate('loom-implement/templates/review.md');
const reportTemplate = rawTemplate('loom-implement/templates/report.md');

const SECTIONS = ['Result', 'Try it', 'Checked', 'Unsure choices', 'Undo', 'Needs you', 'Lessons'];
const PROOF_HEADER = '| Acceptance | Proof | How |';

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

test('the report template has the fixed level-two headings in order, and no other', () => {
  assert.deepEqual(headings(reportTemplate), SECTIONS);
});

test('the report template has the frontmatter keys and a title', () => {
  assert.match(reportTemplate, /^---\nwork_item: <work item id>\ncreated: <ISO 8601 with offset/);
  assert.match(reportTemplate, /\n# Report: </);
});

test('the review template has the proof table between Checked and Findings', () => {
  const order = headings(reviewTemplate);
  assert.deepEqual(order, ['Checked', 'Proof', 'Findings', 'Accepted debt']);
  assert.ok(reviewTemplate.includes(`${PROOF_HEADER}\n|---|---|---|\n`), 'proof table header');
});

test('the report template uses no HTML comment', () => {
  assert.doesNotMatch(reportTemplate, /<!--/);
});

test('the smell baseline lists twelve smells and the review refers to it', () => {
  const smells = rawTemplate('loom-review/references/smells.md');
  assert.equal(smells.split('\n').filter((line) => /^\d+\. /.test(line)).length, 12);
  assert.match(review, /references\/smells\.md/);
});
