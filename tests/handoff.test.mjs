import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Skill text is read with CRLF turned into LF and whitespace collapsed, so wrapped lines match.
const root = fileURLToPath(new URL('..', import.meta.url));
const skill = readFileSync(join(root, 'skills', 'loom-handoff', 'SKILL.md'), 'utf8')
  .replace(/\r\n/g, '\n').replace(/\s+/g, ' ');
const template = readFileSync(join(root, 'skills', 'loom-handoff', 'templates', 'handoff.md'), 'utf8')
  .replace(/\r\n/g, '\n');

test('the template frontmatter names the target repository, and asks for a name rather than a path', () => {
  assert.match(template, /^work_item: .*\ntarget_repository: <name of the repository the next session works in, such as loom; never a path>\nstatus: active$/m);
});

test('the Recheck placeholder of the template names the skill file path of a claim about a loom skill', () => {
  assert.match(template, /^- <a command or a read that shows the State above still holds, one per line; for a claim about a loom skill, the path of its SKILL\.md>$/m);
});

test('the writing step sets target_repository to the folder name of the checkout, never a path', () => {
  assert.match(skill, /Set its `target_repository` to the folder name of the repository the next session works in, such as `loom`, never a path\./);
});

test('the writing step says that a claim about a loom skill names the path of its SKILL.md on a line of its own', () => {
  assert.match(skill, /A claim about what a loom skill does names the path of its `SKILL\.md` on a line of its own\./);
});

test('the picking-up step compares target_repository with the checkout and stops before any Recheck line', () => {
  assert.match(skill, /compare its `target_repository` with the folder name of this checkout/);
  assert.match(skill, /when they differ, stop before any Recheck line runs and name the repository the record is for/);
});

test('the picking-up step reads each loom skill file a claim names as it is now, and reports a claim the file no longer supports', () => {
  assert.match(skill, /reads each loom skill file a claim names as it is now, before it trusts the claim/);
  assert.match(skill, /a claim the file no longer supports is a difference like any other/);
});
