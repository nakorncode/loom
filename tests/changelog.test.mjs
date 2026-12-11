import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// `real` reads a file of this repository.
const real = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const headings = real('CHANGELOG.md').split('\n').filter((line) => line.startsWith('## '));

test('Unreleased sits above the versions, which carry a date', () => {
  assert.deepEqual(headings.slice(0, 2), ['## Version numbers', '## [Unreleased]']);
  for (const line of headings.slice(2)) assert.match(line, /^## \[\d+\.\d+\.\d+-alpha\.\d+\] - \d{4}-\d{2}-\d{2}$/);
});
