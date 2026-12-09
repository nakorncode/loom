import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Each text is read with CRLF normalised and whitespace collapsed, so a regex spans wrapped lines.
const root = fileURLToPath(new URL('..', import.meta.url));
const text = (path) => readFileSync(join(root, path), 'utf8').replace(/\r\n/g, '\n').replace(/\s+/g, ' ');
const skillNames = readdirSync(join(root, 'skills')).sort();

test('the README has a heading for giving an order', () => {
  const readme = text('README.md');
  assert.match(readme, /### Giving an order/);
});

test('the README has a heading for reading the result', () => {
  const readme = text('README.md');
  assert.match(readme, /### Reading the result/);
});

test('the README layout and skills table cover the new files and every shipped skill', () => {
  const readme = text('README.md');
  for (const file of ['report.md', 'questions.md'])
    assert.ok(readme.includes(file), file);
  for (const name of skillNames) assert.ok(readme.includes(`\`${name}\``), `${name} is missing from the README`);
});
