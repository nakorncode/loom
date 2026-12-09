import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Skill text is read with CRLF turned into LF and whitespace collapsed, so wrapped lines match.
const root = fileURLToPath(new URL('..', import.meta.url));
const text = (name) => readFileSync(join(root, 'skills', name, 'SKILL.md'), 'utf8')
  .replace(/\r\n/g, '\n').replace(/\s+/g, ' ');

const interview = text('loom-interview');

test('the interview skill keeps its attribution line', () => {
  assert.match(interview, /Adapted from mattpocock\/skills \(MIT\)\./);
});
