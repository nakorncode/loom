import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Each text is read with CRLF normalised and whitespace collapsed, so a regex spans wrapped lines.
const root = fileURLToPath(new URL('..', import.meta.url));
const text = (path) => readFileSync(join(root, path), 'utf8').replace(/\r\n/g, '\n').replace(/\s+/g, ' ');
const skillNames = readdirSync(join(root, 'skills')).sort();

test('starting a roadmap item writes nothing, runs no interview and recommends a command', () => {
  const roadmap = text('skills/loom-roadmap/SKILL.md');
  assert.match(roadmap, /## Start one 1\. Take the item only when the user names it/);
  assert.match(roadmap, /Write no work item folder and no interview file, change no `Work` cell, and do not run `loom-interview`/);
  assert.match(roadmap, /`loom-interview <Rn>` first, and `loom-autopilot <Rn>` as the alternative/);
  assert.match(roadmap, /`loom-autopilot <Rn>` first, and `loom-interview <Rn>` as the alternative/);
  assert.match(roadmap, /note holds a `Set aside:` line waits on its work branch: recommend `loom-autopilot <Rn>`/);
  assert.doesNotMatch(roadmap, /Create `docs\/work\/<id>\/interview\.md`/);
  assert.doesNotMatch(roadmap, /Read `\.\.\/loom-interview\/SKILL\.md` and follow it/);
});

test('the roadmap next mode names a set-aside row with loom-autopilot and keeps its phrases', () => {
  const roadmap = text('skills/loom-roadmap/SKILL.md');
  assert.match(roadmap, /note holds a `Set aside:` line waits on its work branch\. Name the row and recommend `loom-autopilot <Rn>`/);
  assert.match(roadmap, /`Set aside:` line is named with `loom-autopilot <Rn>`/);
  assert.match(roadmap, /`loom-autopilot` adds a row for a plain-sentence order under `## Orders`/);
  for (const phrase of ['nothing is ready', 'Ask before writing anything', 'loom-roadmap <Rn>'])
    assert.ok(roadmap.includes(phrase), phrase);
});

test('the roadmap description no longer says that starting an item runs the interview', () => {
  const description = readFileSync(join(root, 'skills/loom-roadmap/SKILL.md'), 'utf8').match(/^description: (.*)$/m)[1];
  assert.doesNotMatch(description, /interview/);
  assert.match(description, /Use when/);
});

test('the README describes the optional interview and both ways to start', () => {
  const readme = text('README.md');
  assert.match(readme, /The interview is optional/);
  assert.match(readme, /`\/loom-interview`/);
  assert.match(readme, /`\/loom-implement <id>` writes the spec when the work item has none/);
  assert.match(readme, /`\/loom-guide` says which skill to run now/);
  assert.match(readme, /\/loom-autopilot <a plain sentence>/);
});

test('the roadmap skill does not mention reports_since', () => {
  assert.doesNotMatch(text('skills/loom-roadmap/SKILL.md'), /reports_since/);
});

test('the README explains giving an order and resuming', () => {
  const readme = text('README.md');
  assert.match(readme, /### Giving an order/);
  assert.match(readme, /a plain sentence, which becomes one new roadmap row under `## Orders`/);
  assert.match(readme, /roadmap row ids, such as `R3 R4`/);
  assert.match(readme, /a work item id/);
  assert.match(readme, /One order runs under any finish mode/);
  assert.match(readme, /Several rows or ids need `commit-branch-merge`, because each is merged before the/);
  assert.match(readme, /The run never pushes/);
  assert.match(readme, /blocked item does not end the run/);
  assert.match(readme, /`Set aside:` note is written in the roadmap/);
  assert.match(readme, /skills\/loom-autopilot\/references\/long-runs\.md/);
});

test('the README explains the report and its proof labels', () => {
  const readme = text('README.md');
  assert.match(readme, /### Reading the result/);
  assert.match(readme, /`report\.md` with seven headings: Result, Try it, Checked, Unsure choices,\s*Undo, Needs you and Lessons/);
  assert.match(readme, /`ran`: a run showed it/);
  assert.match(readme, /`read`: it was checked by reading only/);
  assert.match(readme, /`person`: a person still has to check it/);
  assert.match(readme, /`proposed`/);
  assert.match(readme, /`\/loom-review-proposed`/);
});

test('the README stop list says what an interview-less run decides', () => {
  const readme = text('README.md');
  assert.match(readme, /Without an interview, the model settles each open choice and marks an unsure one `proposed`/);
  assert.match(readme, /Serious matters still stop it/);
});

test('the README layout and skills table cover the new files and every shipped skill', () => {
  const readme = text('README.md');
  for (const file of ['report.md', 'evidence/', 'questions.md', 'INDEX.md'])
    assert.ok(readme.includes(file), file);
  for (const name of skillNames) assert.ok(readme.includes(`\`${name}\``), `${name} is missing from the README`);
});

test('the README says a closed work item keeps its spec and its report', () => {
  assert.match(text('README.md'), /A closed work item keeps its spec and its report;/);
});

test('the roadmap next mode reads the set-aside note of the found row before the stage commands', () => {
  const roadmap = text('skills/loom-roadmap/SKILL.md');
  const next = roadmap.slice(roadmap.indexOf('## Next Run'), roadmap.indexOf('## Start one'));
  assert.match(next, /2\. If one is found, read its note first\. When it holds a `Set aside:` line, the row waits on its work branch even though its work item is open or active: name the row and recommend `loom-autopilot <Rn>`, which continues it\. Otherwise name the row and the command for its stage: interviewing recommends `loom-interview <id>`; specified or in progress recommends `loom-implement <id>`\./);
  assert.ok(next.indexOf('read its note first') < next.indexOf('interviewing recommends'));
  assert.match(next, /3\. Otherwise, a row whose note holds a `Set aside:` line waits on its work branch\./);
});
