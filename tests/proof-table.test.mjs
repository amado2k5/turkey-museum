// `proof.py table` is a proof of "Done when" for the orders with framed pages: a ready page needs its rows, a page that waits is listed
// with its reason and never as done, and a page that is neither is a fault.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const PROOF = join(dirname(fileURLToPath(import.meta.url)), '../docs/work-orders/proof.py');
const row = (page, answer = 'yes') => `| \`event/${page}\` | question | sentence | ${answer} |`;
const WAITS = '| 2026-12-27 | T-00 | `event/waiting` waits: no source for the academic account | `ground-work` | |';

function run(pages, { proof, questions = [WAITS], texts = ['ready'] }) {
  const root = mkdtempSync(join(tmpdir(), 'proof-table-'));
  try {
    mkdirSync(join(root, 'content/en/event'), { recursive: true });
    mkdirSync(join(root, 'docs/work-orders'), { recursive: true });
    for (const t of texts) writeFileSync(join(root, `content/en/event/${t}.md`), 'A text.\n');
    writeFileSync(join(root, 'docs/work-orders/QUESTIONS.md'), ['| Date | Order | Question | Who answers | Answer |', '|---|---|---|---|---|', ...questions, ''].join('\n'));
    if (proof) writeFileSync(join(root, 'five.md'), ['| Page | Question | Sentence | Answer |', '|---|---|---|---|', ...proof, ''].join('\n'));
    const r = spawnSync('python3', ['-I', PROOF, 'table', 'five.md', '2', ...pages.map((p) => `content/en/event/${p}.md`)], { cwd: root, encoding: 'utf8' });
    return { code: r.status, out: r.stdout + r.stderr };
  } finally { rmSync(root, { recursive: true, force: true }); }
}

test('a ready page with its proof and a page that waits: no fault, and the waiting page is not done', () => {
  const { code, out } = run(['ready', 'waiting'], { proof: [row('ready'), row('ready')] });
  assert.equal(code, 0, out);
  assert.match(out, /ready: event\/ready\t2 rows of 2\t0 open\tproved/);
  assert.match(out, /waits, not done: event\/waiting\tno source for the academic account/);
  assert.match(out, /1 ready, 1 waiting, 0 neither; 0 faults/);
});

test('a false page, without a text and without a row that says it waits, is a fault', () => {
  const named = '| 2026-12-27 | T-00 | Which day does `event/false` give? | `museum` | |';
  const { code, out } = run(['ready', 'waiting', 'false'], { proof: [row('ready'), row('ready')], questions: [WAITS, named] });
  assert.equal(code, 1, out);
  assert.match(out, /FALSE: event\/false/);
});

test('the rows of a waiting page never fill the proof of a ready one', () => {
  const { code, out } = run(['ready', 'waiting'], { proof: [row('ready'), row('waiting'), row('waiting')] });
  assert.equal(code, 1, out);
  assert.match(out, /ready: event\/ready\t1 rows of 2\t0 open\tNO WHOLE PROOF/);
});

test('an open row of a ready page is a fault, and a page with a text needs its proof whatever QUESTIONS.md says', () => {
  assert.equal(run(['ready'], { proof: [row('ready'), row('ready', '')] }).code, 1);
  assert.equal(run(['waiting'], { proof: [row('ready')], texts: ['waiting'] }).code, 1);
});

test('where every page waits no proof file is needed, and nothing is called done', () => {
  const { code, out } = run(['waiting'], { texts: [] });
  assert.equal(code, 0, out);
  assert.match(out, /0 ready, 1 waiting, 0 neither; 0 faults/);
});
