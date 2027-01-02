// Runs the browser tests (tests/*.e2e.cjs), all of them or one CI part of them, and proves that nothing was left out.
//   node scripts/run_e2e.mjs                  every test, one after another (npm run test:learn)
//   node scripts/run_e2e.mjs touch shadow3d   only these tests
//   node scripts/run_e2e.mjs --part=2/6       one CI part; add --out=file.json to save what ran
//   node scripts/run_e2e.mjs --plan=6         print how the tests are shared out
//   node scripts/run_e2e.mjs --verify=dir     check the saved parts: every test ran exactly once and passed
// Tests in one part never run side by side, because several of them time animations and a busy machine would make them flaky.
import { spawnSync } from 'node:child_process';
import { appendFileSync, existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
// guide_live talks to the real Guide API and costs money, so it only runs by hand (npm run test:guide-live).
const BY_HAND = ['guide_live'];
// Rough seconds on a GitHub runner. They only balance the parts: a new test file is picked up without being listed here.
// A file listed here that is gone stops the run, so a test cannot disappear unnoticed.
const SECONDS = { learn: 49, visual: 99, visual2: 37, split: 6, theme: 75, touch: 759, world: 8, labs: 39, flagships: 68, flagships2: 22,
  flagships3: 62, flagships4: 36, phone_layout: 69, guide_mood: 36, ux: 40, next_badges: 5, polish: 16, site: 7, finder: 39, shadow3d: 120, shadow3d_phone: 45 };
const UNKNOWN_SECONDS = 60;
// touch visits every lesson, so it runs in pieces, each with its own share of the lessons and a fresh browser (WN_SHARD in the test).
const PIECES = { touch: 6 };

function stop(message) { console.error(message); process.exit(1); }

// Every piece of work: one per test file, or several for a file in PIECES.
function allUnits() {
  const files = readdirSync(join(ROOT, 'tests')).filter(f => f.endsWith('.e2e.cjs')).map(f => f.slice(0, -'.e2e.cjs'.length)).sort();
  const gone = Object.keys(SECONDS).filter(name => !files.includes(name));
  if (gone.length) stop('Test files are missing: ' + gone.join(', '));
  return files.filter(name => !BY_HAND.includes(name)).flatMap(name => {
    const pieces = PIECES[name] || 1, seconds = (SECONDS[name] || UNKNOWN_SECONDS) / pieces;
    return Array.from({ length: pieces }, (_, i) => ({ id: pieces > 1 ? `${name} ${i + 1}/${pieces}` : name, name, shard: pieces > 1 ? `${i + 1}/${pieces}` : '', seconds }));
  });
}

// Longest first, each to the part with the least work so far. The same input always gives the same plan.
function plan(count) {
  const parts = Array.from({ length: count }, () => ({ seconds: 0, units: [] }));
  for (const unit of allUnits().sort((a, b) => b.seconds - a.seconds || (a.id < b.id ? -1 : 1))) {
    const part = parts.reduce((least, p) => (p.seconds < least.seconds ? p : least));
    part.units.push(unit); part.seconds += unit.seconds;
  }
  return parts;
}

// Runs one unit and returns its result. A test killed by a signal has no exit code and counts as failed.
function run(unit) {
  console.log(`\n=== ${unit.id}`);
  const env = { ...process.env }; delete env.WN_SHARD; if (unit.shard) env.WN_SHARD = unit.shard;
  const start = Date.now(), r = spawnSync(process.execPath, [join('tests', unit.name + '.e2e.cjs')], { cwd: ROOT, env, stdio: 'inherit' });
  return { id: unit.id, ok: r.status === 0, seconds: Math.round((Date.now() - start) / 1000) };
}

function report(title, results) {
  const total = results.reduce((sum, r) => sum + r.seconds, 0), rows = [...results].sort((a, b) => b.seconds - a.seconds);
  console.log(`\n${title}: ${results.length} runs, ${total} s`);
  for (const r of rows) console.log(`${String(r.seconds).padStart(5)} s  ${r.ok ? 'ok  ' : 'FAIL'}  ${r.id}`);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `### ${title}: ${total} s\n\n| Test | Seconds | Result |\n|---|---|---|\n${rows.map(r => `| ${r.id} | ${r.seconds} | ${r.ok ? 'ok' : 'FAIL'} |`).join('\n')}\n\n`);
}

// The saved parts must hold every planned unit exactly once, all passed. Anything missing, repeated or unknown is a failure.
function verify(dir) {
  const results = (existsSync(dir) ? readdirSync(dir) : []).filter(f => f.endsWith('.json')).flatMap(f => JSON.parse(readFileSync(join(dir, f), 'utf8')));
  const planned = allUnits().map(u => u.id), ran = results.map(r => r.id), bad = [];
  for (const id of planned) { const n = ran.filter(x => x === id).length; if (n !== 1) bad.push(`${id} ran ${n} times`); }
  for (const id of new Set(ran)) if (!planned.includes(id)) bad.push(`${id} is not a planned test`);
  for (const r of results) if (r.ok !== true) bad.push(`${r.id} failed`);
  report('All parts', results);
  if (bad.length) stop('\n' + bad.join('\n'));
  console.log(`\nall ${planned.length} planned runs happened once and passed`);
}

function main(args) {
  const option = name => args.find(a => a.startsWith(`--${name}=`))?.slice(name.length + 3);
  const unknown = args.filter(a => a.startsWith('-') && !/^--(part|out|plan|verify)=./.test(a));
  if (unknown.length) stop('Unknown option: ' + unknown.join(' '));
  if (option('verify')) return verify(option('verify'));
  if (option('plan')) return plan(Number(option('plan'))).forEach((p, i) => console.log(`part ${i + 1}: about ${Math.round(p.seconds)} s  ${p.units.map(u => u.id).join(', ')}`));
  let units = allUnits(), title = 'Browser tests';
  const names = args.filter(a => !a.startsWith('-')), part = option('part');
  if (part) {
    const [, k, n] = part.match(/^([1-9]\d?)\/([1-9]\d?)$/) || stop('--part must look like 2/6');
    if (+k > +n) stop('--part must look like 2/6');
    units = plan(+n)[k - 1].units; title = `Part ${part}`;
  }
  const wrong = names.filter(name => !units.some(u => u.name === name));
  if (wrong.length) stop('No such test: ' + wrong.join(', '));
  if (names.length) units = units.filter(u => names.includes(u.name));
  if (!units.length) stop('Nothing to run');
  const results = units.map(run);
  if (option('out')) writeFileSync(option('out'), JSON.stringify(results, null, 1) + '\n');
  report(title, results);
  const failed = results.filter(r => !r.ok);
  if (failed.length) stop(`\n${failed.length} failed: ${failed.map(r => r.id).join(', ')}`);
  console.log('\nall browser tests passed');
}
main(process.argv.slice(2));
