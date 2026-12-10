import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const raw = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const flat = (text) => text.replace(/\s+/g, ' ');

test('loom-update compares block numbers before installing and never downgrades', () => {
  const skill = raw('skills/loom-update/SKILL.md');
  const look = flat(skill.slice(skill.indexOf('\n## 2. Look\n'), skill.indexOf('\n## 3. Install\n')));
  assert.match(look, /compare the number in its marker with the number in `\.\.\/loom-init\/templates\/agents-block\.md`/);
  assert.match(look, /higher[^.]*install nothing, write nothing and commit nothing/);
  assert.match(look, /`npx skills@1\.10\.0 add nakorncode\/loom -g`/);
  assert.match(look, /`git pull` in that clone/);
});

test('the README says where the skills live and when a repository is updated', () => {
  const readme = flat(raw('README.md'));
  assert.match(readme, /copies committed in the repository are the set that counts/);
  assert.match(readme, /Install only `loom-init` and `loom-update` globally/);
  assert.match(readme, /when you start work in it/);
  assert.match(readme, /only for working on loom itself/);
});
