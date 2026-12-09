import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const text = (path) => readFileSync(fileURLToPath(new URL(`../${path}`, import.meta.url)), 'utf8');

test('the report template ends with Lessons', () => {
  const headings = [...text('skills/loom-implement/templates/report.md').matchAll(/^## (.+)$/gm)].map((m) => m[1]);
  assert.equal(headings.at(-1), 'Lessons');
});

test('the managed block carries a version marker', () => {
  const block = text('skills/loom-init/templates/agents-block.md').replace(/\s+/g, ' ');
  assert.match(block, /loom:start v:\d+/);
});

test('the handoff template has a Recheck section', () => {
  assert.match(text('skills/loom-handoff/templates/handoff.md'), /^## Recheck$/m);
});

test('the spec template has a Registration points section', () => {
  assert.match(text('skills/loom-spec/templates/spec.md'), /^## Registration points$/m);
});
