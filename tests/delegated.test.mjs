import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Skill text is read with CRLF turned into LF and whitespace collapsed, so wrapped lines match.
const root = fileURLToPath(new URL('..', import.meta.url));
const text = (name) => readFileSync(join(root, 'skills', name, 'SKILL.md'), 'utf8')
  .replace(/\r\n/g, '\n').replace(/\s+/g, ' ');
const section = (source, start, end) => source.slice(source.indexOf(start), source.indexOf(end));

const spec = text('loom-spec');
const implement = text('loom-implement');
const interview = text('loom-interview');

const gather = section(spec, '## 1. Gather', '## 2. Spec');
const withInterview = section(gather, 'With an `interview.md`', 'Without an `interview.md`');
const withoutInterview = gather.slice(gather.indexOf('Without an `interview.md`'));
const seriousInGather = section(gather, 'Serious matters', 'A caller that runs');
const seriousInStops = section(implement, 'Stop to ask the user only for', '## 2. Next task');
const serious = [
  /loss that reverting cannot restore/,
  /spending money/,
  /secrets or credentials/,
  /sending anything outside the machine/,
  /changing files outside the repository/,
];

test('a less sure choice that binds nothing else is noted in loom-spec, loom-implement and the autopilot default mode', () => {
  assert.match(gather, /binds nothing else/);
  assert.match(implement, /binds nothing else may take a source starting with `noted` instead/);
  assert.match(text('loom-autopilot'), /or a source starting with `noted` when it binds nothing else/);
});

test('a choice from an unanswered round is proposed in loom-spec, loom-implement and the autopilot default mode', () => {
  const autopilot = text('loom-autopilot');
  for (const skill of [spec, implement, autopilot]) assert.match(skill, /unanswered round/);
  assert.match(autopilot, /In the default mode, a choice from an unanswered round gets a source starting with `proposed`/);
  assert.match(autopilot, /Full mode differs in one thing: it marks no decision `proposed`/);
});

test('the spec step runs loom-research for a fact a choice rests on, and cites the record', () => {
  assert.match(gather, /rests on facts you do not reliably know/);
  assert.match(gather, /run `..\/loom-research\/SKILL\.md`/);
});

test('without an interview the spec step asks nothing and does not send the user to loom-interview', () => {
  assert.match(gather, /Without an `interview\.md`, the interview is optional/);
  const before = withoutInterview.slice(0, withoutInterview.indexOf('Serious matters'));
  assert.match(before, /Ask nothing\./);
  assert.doesNotMatch(before, /S1/);
  assert.match(before, /Do not send the user to `loom-interview`/);
  assert.match(before, /do not stop: the run goes on/);
});

test('without an interview a choice 75 percent sure gets assistant and a less sure one gets proposed', () => {
  const before = withoutInterview.slice(0, withoutInterview.indexOf('Serious matters'));
  assert.match(before, /at least 75 percent sure[^.]*source `assistant`/);
  assert.match(before, /decide it with your recommendation/);
  assert.match(before, /source that starts with `proposed`/);
  assert.match(before, /Why column of a `proposed` row says why[^.]*what it costs if it is wrong/);
});

test('without an interview serious matters still stop the run, in the spec step and in loom-implement', () => {
  for (const pattern of serious) {
    assert.match(seriousInGather, pattern, `loom-spec: ${pattern}`);
    assert.match(seriousInStops, pattern, `loom-implement: ${pattern}`);
  }
});

test('with an interview file the asking rules stay', () => {
  assert.match(withInterview, /the owner settles the toss-ups/);
  assert.match(withInterview, /at least 75 percent sure[^.]*source `assistant`/);
  assert.match(withInterview, /less sure, ask it/);
  assert.match(withInterview, /`S1`, `S2` in place of `Q1`/);
  assert.match(withInterview, /end the turn and wait/);
  assert.match(withInterview, /Send the user to `loom-interview` instead when the choices form a tree/);
});

test('a small order gets a short spec and one task, and every order still gets a work item', () => {
  const specSection = section(spec, '## 2. Spec', '## 3. Tasks');
  const tasks = section(spec, '## 3. Tasks', '## 4. Decisions');
  assert.match(tasks, /small order gets one task/);
});

test('activation lets only a serious matter stay undecided in a run without an interview', () => {
  const activate = section(spec, '## 5. Activate', '## Next step');
  assert.match(activate, /In a run without an interview only a serious matter can stay undecided/);
  assert.match(activate, /source starting with `proposed`/);
  assert.match(activate, /every decision with a source starting with `proposed`/);
});

test('the next step of loom-spec may name loom-review-proposed as one of at most two alternatives', () => {
  const next = spec.slice(spec.indexOf('## Next step'));
  assert.match(next, /`loom-review-proposed <id>` when the spec holds `proposed` rows/);
});

test('loom-implement is for an owner who stays, and loom-autopilot for one who leaves', () => {
  assert.match(implement, /This skill is for an owner who stays; an owner who leaves uses `loom-autopilot`\./);
});

test('loom-implement writes the spec first from an interview, an order or a conversation, then goes on', () => {
  const open = section(implement, '## 1. Open', '## 2. Next task');
  assert.match(open, /A work item with no task files gets them first: follow `\.\.\/loom-spec\/SKILL\.md` sections 1 to 5, then go on here\./);
});

test('loom-implement asks less sure choices with an interview and records them as proposed without one', () => {
  assert.match(seriousInStops, /a choice you are less than 75 percent sure of, only in a work item with an `interview\.md`/);
  assert.match(implement, /less sure, and the work item has an `interview\.md`, ask it in a plain chat round numbered `S1`, `S2` and wait/);
  assert.match(implement, /Less sure, and there is no `interview\.md`: record it as a row with a source starting with `proposed` in the same table, and go on/);
  assert.match(implement, /Otherwise keep going until section 5\./);
});

test('the hand-over lists assistant and proposed decisions, and the next step may name loom-review-proposed', () => {
  const report = section(implement, '## 5. Hand over', '## Agents');
  assert.match(report, /source starting with `proposed`/);
  assert.match(report, /`loom-review-proposed <id>` may be one of the alternatives in Next step/);
  const next = implement.slice(implement.indexOf('## Next step'));
});

test('the interview skill says near the top that the interview is optional and keeps its attribution', () => {
  assert.ok(interview.indexOf('The interview is optional.') < interview.indexOf('## Record'));
  assert.match(interview, /A work item without one has its open choices settled by the model/);
  assert.match(interview, /Adapted from mattpocock\/skills \(MIT\)\./);
});
