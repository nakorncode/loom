import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Skill text is read with CRLF turned into LF and whitespace collapsed, so wrapped lines match.
const root = fileURLToPath(new URL('..', import.meta.url));
const raw = (...parts) => readFileSync(join(root, ...parts), 'utf8').replace(/\r\n/g, '\n');
const skillRaw = raw('skills', 'loom-autopilot', 'SKILL.md');
const text = skillRaw.replace(/\s+/g, ' ');
const refRaw = raw('skills', 'loom-autopilot', 'references', 'long-runs.md');
const ref = refRaw.replace(/\s+/g, ' ');

const section = (source, start, end) => {
  const from = source.indexOf(start);
  assert.notEqual(from, -1, `missing: ${start}`);
  const to = end ? source.indexOf(end, from) : source.length;
  assert.notEqual(to, -1, `missing: ${end}`);
  return source.slice(from, to);
};

const start = section(text, '## 0. Start', '## 1. Input');
const input = section(text, '## 1. Input', '## Full mode');
const preflight = section(text, '## 2. Preflight', '## 3. Per item');
const perItem = section(text, '## 3. Per item', '## 4. Subagents');
const finish = section(text, '## 5. Review, close and finish', '## 6. questions.md');
const questions = section(text, '## 6. questions.md', '## 7. Status line');
const status = section(text, '## 7. Status line', '## 8. Stops and set aside');
const stops = section(text, '## 8. Stops and set aside', 'Set aside. A blocked item');
const setAside = section(text, 'Set aside. A blocked item', '## 9. Running again');
const again = section(text, '## 9. Running again', '## 10. Report');
const report = section(text, '## 10. Report', '## Next step');

test('the description says what the run takes and when to use it, under the frontmatter limits', () => {
  const description = skillRaw.match(/^description: (.*)$/m)[1];
  assert.match(description, /Use when/);
  assert.doesNotMatch(description, /: /);
  assert.ok(description.length < 1024);
});

test('the word full selects full mode and is not part of the order', () => {
  assert.match(input, /The word `full`, when it is among the arguments, selects full mode/);
  assert.match(input, /It is not part of the order or of the ids/);
});

test('arguments that are all row ids or work item ids are ids, anything else is one order', () => {
  assert.match(input, /every other argument is a roadmap row id \(`R<n>`\) or a work item id, they are ids/);
});

test('with no arguments the run lists the rows, recommends and waits, and never picks rows', () => {
  assert.match(input, /With no other argument, or when the target is unclear, run nothing/);
  assert.match(input, /Never pick rows yourself/);
});

test('an order gets a row under Orders, and the roadmap is created from the template when missing', () => {
  assert.match(preflight, /For an order, add its row/);
  assert.match(preflight, /Put it under `## Orders`/);
  assert.match(preflight, /create it from `\.\.\/loom-roadmap\/templates\/roadmap\.md`/);
  assert.match(preflight, /The id follows the rule of `\.\.\/loom-roadmap\/SKILL\.md`/);
});

test('preflight requires the main checkout on the default branch and refuses deferred and dropped rows', () => {
  assert.match(preflight, /The main checkout must be on the default branch/);
  assert.match(preflight, /whose Status is `deferred` or `dropped`, or whose Work is `deferred` or `dropped`, is refused/);
  assert.match(preflight, /A refused row ends the start/);
});

test('a row with Work none continues a set-aside or branch-given work item, and done work is skipped', () => {
  assert.match(preflight, /whose Work is `none` is new, unless its Notes hold a `Set aside:` line/);
  assert.match(preflight, /A spec with `status: done` is reported as done and skipped/);
});

test('a work item with an interview and no spec is run by writing the spec from the interview', () => {
  assert.match(preflight, /A folder with an `interview\.md` and no `spec\.md` is continued by writing the spec from the interview/);
});

test('one order runs under any finish mode, and several ids need commit-branch-merge', () => {
  assert.match(preflight, /A single order or a single id runs under any of the three modes/);
  assert.match(preflight, /For several ids the mode must be `commit-branch-merge`/);
});

test('the preflight states the consent rule and the consent line', () => {
  assert.match(preflight, /changes only with consent/);
  assert.match(preflight, /Consent: the loom block of the instruction file may change\./);
});

test('no sentence still makes commit-branch-merge the value for every run', () => {
  assert.doesNotMatch(text, /finish value must be `commit-branch-merge`/);
  assert.doesNotMatch(text, /finish value is `commit-branch-merge`/);
  assert.doesNotMatch(text, /for every run/);
  assert.doesNotMatch(text, /Autopilot runs only that mode/);
  assert.doesNotMatch(text, /The finish value must be `commit-branch-merge`/);
});

test('a run never pushes: each mode prints the command for the owner and stops short of a push', () => {
  assert.match(finish, /`commit-branch`: keep the branch and print the push command for the owner to run\. Never push/);
  assert.match(finish, /`commit-branch-merge`: merge by fast-forward/);
  assert.match(finish, /Print the push command for the owner, with the commits it would publish/);
  assert.match(report, /Never push\. Never open a pull request/);
});

test('under do-nothing the work stays uncommitted on the work branch, and the report names the command left to the owner', () => {
  assert.match(finish, /`do-nothing`: leave everything uncommitted on the work branch/);
  assert.match(report, /The `Needs you` section of each report names the same command/);
});

test('the per item overrides keep the no-interview, no-undecided and 75 percent rules', () => {
  assert.match(perItem, /No interview round\. The run never invokes `loom-interview`/);
  assert.match(perItem, /The spec never gets an `undecided:` line/);
  assert.match(perItem, /at least 75 percent sure of gets the source `assistant`/);
  assert.match(perItem, /gets a source starting with `proposed`/);
  assert.match(perItem, /In full mode, every choice gets the source `assistant`/);
  assert.match(full(), /marks no decision `proposed`/);
});

function full() {
  return section(text, '## Full mode', '## 2. Preflight');
}

test('the questions section points to the questions.md section of loom-implement', () => {
  assert.match(questions, /the section `### questions\.md` of `\.\.\/loom-implement\/SKILL\.md` says/);
  assert.match(questions, /Full mode writes none, because it marks no row `proposed`/);
});

test('a size rule for the spec follows loom-spec rather than copying it', () => {
  assert.match(perItem, /Size them to the order, as its section 2 and section 3 say/);
});

test('the goal line is optional, and a stopped run resumes by running the same command again', () => {
  assert.match(start, /It is optional: type it as `\/goal`/);
  assert.match(start, /The run does not need it/);
  assert.match(start, /resumes when the same command runs again/);
});

test('the goal line is bounded by 40 turns for each row and points to the reference for other harnesses', () => {
  assert.match(start, /\/goal every named row is done or blocked, or the status line shows a stop, or stop after <N> turns/);
  assert.match(start, /N is 40 times the number of rows: `N = 40 x rows`/);
  assert.match(start, /For one row, N is 40/);
  assert.match(start, /For a harness other than Claude Code, point to `references\/long-runs\.md`/);
});

test('the status line keeps its shape and blocked covers set-aside and dependent rows', () => {
  assert.match(text, /`autopilot: done <ids> \| blocked <ids or none> \| next <id or none> \| stop <reason or none>`/);
  assert.match(status, /`blocked` lists the rows set aside under section 8 and the rows skipped because they depend on one of them/);
  assert.match(status, /`stop` is for run-ending stops only/);
});

test('a closed item counts as done and is not closed again under a finish mode that does not merge', () => {
  assert.match(status, /`done` lists the named rows whose work item is closed after a passing review and finished under the finish mode/);
  assert.match(status, /Under `commit-branch` and `do-nothing` the default branch never shows that/);
  assert.match(again, /under `commit-branch` or `do-nothing`, spec `done` only on the work branch: finished and waiting for the owner, skipped/);
});

test('a passing verdict is enough to close, and closing sets the spec done', () => {
  assert.match(finish, /A review passes when its verdict is `pass`\. Then close the item once, as `\.\.\/loom-implement\/SKILL\.md` section 4 describes for a pass/);
  assert.match(finish, /Then finish it with the mode of section 2/);
});

test('a second run resumes a task the interrupted run left claimed', () => {
  assert.match(again, /possibly your own interrupted run is resumed without asking; a task that someone else holds stays theirs/);
});

test('stops no longer include a blocked task or a change outside owned paths', () => {
  assert.doesNotMatch(stops, /a blocked task, after two failed attempts/);
  assert.doesNotMatch(text, /Other stops also end the run/);
  assert.match(stops, /a serious matter, which the run never decides by itself/);
  assert.match(stops, /any push, pull request or remote creation/);
  assert.match(stops, /a merge that is not safe under the merge rules/);
});

test('section 8 sets aside a task that needs the loom block without consent', () => {
  assert.match(setAside, /loom block of the instruction\s+file without consent is set aside/);
});

test('a blocked item is set aside on its branch and recorded in the roadmap, not a stop', () => {
  assert.match(setAside, /a task that needs a change outside its owned paths, which the run marks blocked instead of asking/);
  assert.match(setAside, /commit the task file with its status `blocked`/);
  assert.match(setAside, /Keep the branch, switch the checkout back to the default branch, and never merge the branch\./);
  assert.match(setAside, /add to `docs\/ROADMAP\.md` one line that starts with `Set aside:` under `## Notes`/);
  assert.match(setAside, /names the work branch `loom\/<id>` and the reason/);
});

test('the set-aside step commits the roadmap alone', () => {
  assert.doesNotMatch(setAside, /reports_since/);
  assert.match(setAside, /Commit the roadmap alone, as `docs: set aside <id>`\. Stage only that path/);
});

test('rows that depend on a set-aside row are not run, and doubt counts as dependence', () => {
  assert.match(setAside, /Continue only with rows that do not depend on the set-aside row/);
  assert.match(setAside, /When unsure, the row depends/);
  assert.match(setAside, /A dependent row is not run/);
  assert.match(setAside, /A row found to depend only after its documents exist/);
});

test('a row that waits for a set-aside row does not block that row when it is continued', () => {
  assert.match(setAside, /The `Set aside:` line of a row that waits for another names that row/);
  assert.match(setAside, /does not count the work item of a row that waits for it, directly or through another waiting row/);
});

test('running again continues each row from its stage, skips done rows and finds unmerged work', () => {
  assert.match(again, /interview and no spec: write the spec from the interview/);
  assert.match(again, /every task done and no review/);
  assert.match(again, /review `pass` and not merged: close and finish/);
  assert.match(again, /Done rows are skipped/);
});

test('a continued item gets its blocked task open again, and a continued branch is rebased and reviewed again', () => {
  assert.match(again, /gets its blocked task set back to `open`, for one new try/);
  assert.match(again, /remove the row's `Set aside:` line on that branch/);
  assert.match(again, /Without a set-aside row or a continued branch, a moved default branch or a conflict at merge stays a hard stop/);
});

test('a second run rebases only a clean working tree, keeps its partial work and keeps one set-aside line', () => {
  assert.match(again, /A rebase needs a clean working tree/);
  assert.match(again, /A `do-nothing` run commits no task, so it neither rebases nor removes the line/);
  assert.match(again, /replaces the row's earlier `Set aside:` line instead of adding a second one/);
});

test('removing a set-aside line on a continued branch commits it before the review', () => {
  assert.match(again, /remove the row's `Set aside:` line on that branch, commit the change, and review the item again before it merges/);
  assert.doesNotMatch(again, /reports_since/);
});

test('the report points to each item report and to the set-aside and skipped rows', () => {
  assert.match(report, /the path of its `report\.md`/);
  assert.match(report, /`docs\/work\/<id>\/report\.md`, or on the work branch `loom\/<id>` when the item is unmerged/);
  assert.match(report, /each set-aside row and each skipped row, with its reason, its work branch, and the command to continue it: `loom-autopilot <ids>`/);
  assert.match(report, /every `proposed` decision of each item/);
  assert.match(report, /the `assistant` decisions for information/);
});

test('the report claims no report.md for a set-aside item and points to its blocked task', () => {
  assert.match(report, /A set-aside item has no report yet, because closing writes it: point to the notes of its blocked task instead/);
});

test('the next step keeps the existing recommendation rule', () => {
  const next = section(text, '## Next step', '```');
  assert.match(next, /Recommend `\/loom-review-proposed` first when any `proposed` row waits, and `\/loom-roadmap` when none does/);
});

test('the reference covers the four harnesses with permission, bound and resume', () => {
  const headings = ['Claude Code', 'Codex', 'OpenCode', 'Kiro'];
  for (const name of headings) {
    const block = refRaw.slice(refRaw.indexOf(`## ${name}\n`)).split(/\n## /)[0];
    assert.ok(block.includes(`## ${name}`), `missing heading ${name}`);
    assert.match(block, /Keep going:/, `${name}: keep going`);
    assert.match(block, /Permission:/, `${name}: permission`);
    assert.match(block, /Bound:/, `${name}: bound`);
    assert.match(block, /Resume:/, `${name}: resume`);
    assert.match(block, /untried/, `${name}: untried`);
  }
});

test('the reference says at the top that no point was tried and marks each point', () => {
  const top = ref.slice(0, ref.indexOf('## Claude Code'));
  assert.match(top, /`untried`/);
  assert.match(top, /`unverified`/);
});

test('the reference says the Codex workspace sandbox keeps .git read-only and blocks unattended commits', () => {
  const codex = ref.slice(ref.indexOf('## Codex'), ref.indexOf('## OpenCode'));
  assert.match(codex, /`workspace-write`/);
  assert.match(codex, /the `\.git` directory is read-only/);
});

test('the reference never recommends skipping every permission check outside a container or VM', () => {
  const flags = [...ref.matchAll(/--dangerously-skip-permissions|--trust-all-tools/g)];
  assert.ok(flags.length >= 2);
  for (const flag of flags) {
    const window = ref.slice(Math.max(0, flag.index - 200), flag.index + 200);
    assert.match(window, /container|virtual machine|sandbox runtime/, flag[0]);
  }
});

test('the reference names no research record path and the skill points to it', () => {
  assert.doesNotMatch(refRaw, /docs\/research/);
  assert.doesNotMatch(skillRaw, /docs\/research/);
  assert.match(text, /references\/long-runs\.md/);
});
