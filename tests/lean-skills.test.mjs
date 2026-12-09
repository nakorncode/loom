import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const text = (path) => readFileSync(fileURLToPath(new URL(`../${path}`, import.meta.url)), 'utf8');
const skills = ['loom-spec', 'loom-implement', 'loom-review', 'loom-research', 'loom-handoff', 'loom-interview', 'loom-autopilot', 'loom-roadmap'];

test('the report template asks for two lines of Lessons', () => {
  assert.match(text('skills/loom-implement/templates/report.md'), /^<Two lines\./m);
});

test('loom-research and loom-handoff delete the older record they replace', () => {
  assert.match(text('skills/loom-research/SKILL.md'), /delete the older file\s+in the same commit/);
  assert.match(text('skills/loom-handoff/SKILL.md'), /Delete earlier `active` records/);
});

test('the report template ends with Lessons', () => {
  const headings = [...text('skills/loom-implement/templates/report.md').matchAll(/^## (.+)$/gm)].map((m) => m[1]);
  assert.equal(headings.at(-1), 'Lessons');
});

test('no skill mentions reports_since, and no skill tells the agent to mark a record superseded', () => {
  for (const name of skills) {
    const skill = text(`skills/${name}/SKILL.md`);
    assert.doesNotMatch(skill, /reports_since/, name);
    assert.doesNotMatch(skill, /set its `status: superseded`|Mark earlier `active` records/, name);
  }
});

test('the managed block describes the leaner records', () => {
  const block = text('skills/loom-init/templates/agents-block.md').replace(/\s+/g, ' ');
  assert.match(block, /loom:start v:\d+/);
  assert.match(block, /closing deletes its interview, task files and review/);
});

test('a handoff has a Recheck section that the next session runs, and research may read in the background', () => {
  const handoff = text('skills/loom-handoff/SKILL.md').replace(/\s+/g, ' ');
  assert.match(handoff, /Fill `## Recheck` with the commands or reads that show the State still holds/);
  assert.match(text('skills/loom-handoff/templates/handoff.md'), /^## Recheck$/m);
  const research = text('skills/loom-research/SKILL.md').replace(/\s+/g, ' ');
});

test('the spec names its registration points before the tasks, and the template holds the section', () => {
  assert.match(text('skills/loom-spec/templates/spec.md'), /^## Registration points$/m);
  assert.match(text('skills/loom-spec/SKILL.md'), /Registration\s+points/);
});

test('loom-prune-roadmap removes done and dropped rows, keeps ids and open ideas, and the router offers it', () => {
  const prune = text('skills/loom-prune-roadmap/SKILL.md').replace(/\s+/g, ' ');
  assert.match(prune, /Remove each row whose Status is `done` or `dropped`\. A row of any other status stays/);
  assert.match(prune, /Keep `Highest id used` as it is\. Ids are never reused or renumbered/);
  assert.match(prune, /Commit `docs\/ROADMAP\.md` as `docs: prune the roadmap`/);
  assert.match(text('skills/loom-guide/SKILL.md'), /\| a roadmap row whose Status is `done` \| `loom-prune-roadmap` \|/);
});

test('the guide reads docs/decisions/ and names loom-retro as an alternative only then, never as the recommendation', () => {
  const guide = text('skills/loom-guide/SKILL.md');
  assert.match(guide, /`docs\/decisions\/` holds a record/);
  assert.match(guide, /`loom-retro` may be one of the alternatives, and it is never the recommended command/);
});
