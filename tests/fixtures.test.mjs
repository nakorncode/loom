import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));

test('every template exists in its owning skill', () => {
  for (const path of [
    'loom-init/templates/agents-block.md', 'loom-init/templates/glossary.md',
    'loom-interview/templates/interview.md', 'loom-spec/templates/spec.md', 'loom-spec/templates/task.md',
    'loom-spec/templates/decision.md', 'loom-implement/templates/report.md', 'loom-implement/templates/review.md',
    'loom-research/templates/research.md', 'loom-roadmap/templates/roadmap.md', 'loom-handoff/templates/handoff.md',
  ]) assert.ok(existsSync(join(root, 'skills', path)), path);
});
