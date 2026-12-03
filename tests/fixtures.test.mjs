import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const sample = join(root, 'tests/fixtures/sample-repo');
const work = 'docs/work/20260105-0900-greeting-flag';

test('every template exists in its owning skill', () => {
  for (const path of [
    'loom-init/templates/agents-block.md', 'loom-init/templates/allow',
    'loom-init/templates/glossary.md', 'loom-interview/templates/interview.md',
    'loom-spec/templates/spec.md', 'loom-spec/templates/task.md',
    'loom-spec/templates/decision.md', 'loom-implement/templates/review.md',
    'loom-research/templates/research.md', 'loom-roadmap/templates/roadmap.md', 'loom-handoff/templates/handoff.md',
  ]) assert.ok(existsSync(join(root, 'skills', path)), path);
});

test('the sample repository holds one example of each record', () => {
  for (const path of [
    `${work}/spec.md`, `${work}/interview.md`, `${work}/review.md`, `${work}/tasks/01-add-flag.md`,
    'GLOSSARY.md', '.loom/allow',
  ]) assert.ok(existsSync(join(sample, path)), path);
  for (const dir of ['docs/decisions', 'docs/research', 'docs/handoff'])
    assert.ok(readdirSync(join(sample, dir)).length > 0, dir);
});
