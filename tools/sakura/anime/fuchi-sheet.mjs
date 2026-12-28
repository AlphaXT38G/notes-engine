// Fuchi's sheet, made and packed: node fuchi-sheet.mjs [--art]
// bodies.mjs reads o/bodies/bodies.json when it starts and writes it when it ends: whoever packed another fighter meanwhile would be
// lost. So the file is watched while it runs, and only Fuchi's own entries are put into what the others last wrote.
import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url)),
  art = process.argv.includes('--art'),
  file = resolve(here, 'o/bodies/bodies.json'),
  skins = resolve(here, '../duel/skins/bodies.json'),
  read = f => {
    try {
      return JSON.parse(readFileSync(f, 'utf8'));
    } catch (e) {
      return null;
    }
  };
const run = (cmd, args) =>
  new Promise(done => {
    let said = '';
    const c = spawn(cmd, args, { cwd: here });
    for (const s of [c.stdout, c.stderr]) s.on('data', d => (said += d));
    c.on('close', code => done([code, said.trim()]));
  });
let last = read(file),
  ended = false;
const mine = f => JSON.stringify([f.rigs.fuchi, f.sheets.fuchi]),
  was = last && last.rigs.fuchi ? mine(last) : '';
// the last version before our own: it still has our old entries
const watch = setInterval(() => {
  const f = ended ? null : read(file);
  if (f && (!f.rigs.fuchi || mine(f) === was || art)) last = f;
}, 60);
const [code, said] = await run('node', ['bodies.mjs', 'fuchi', ...(art ? ['--art'] : [])]);
ended = true;
clearInterval(watch);
console.log(said);
if (code) process.exit(code);
if (!art) {
  const now = read(file),
    packed = read(skins) || { rigs: {}, sheets: {}, weapons: {} };
  for (const k of ['rigs', 'sheets', 'weapons']) {
    const all = { ...packed[k], ...now[k], ...(last ? last[k] : {}) };
    all.fuchi = now[k].fuchi;
    now[k] = all;
  }
  writeFileSync(file, JSON.stringify(now));
}
console.log((await run('python', ['pack.py', 'bodies', 'fuchi', ...(art ? ['art'] : [])]))[1]);
console.log('kept:', Object.keys(read(file).rigs).join(' '), '| packed:', Object.keys(read(skins).rigs).join(' '));
