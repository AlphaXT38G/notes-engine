// Varvara's sheet, made and packed: node varvara-sheet.mjs, then node varvara-sheet.mjs --art
//   -> ../duel/skins/varvara-front34.webp (-art.webp), and her entries, hers only, in ../duel/skins/bodies.json.
// bodies.mjs reads o/bodies/bodies.json when it starts and writes it when it ends: whoever packed another fighter meanwhile would be
// lost. So the file is watched while it runs, and what the others wrote is put back. The site's own folder is not touched:
// ../duel/site.py copies the skins there.
import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync, renameSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url)),
  art = process.argv.includes('--art'),
  ID = 'varvara',
  name = `${ID}-front34${art ? '-art' : ''}`,
  file = resolve(here, 'o/bodies/bodies.json'),
  skins = resolve(here, '../duel/skins'),
  packed = resolve(skins, 'bodies.json'),
  KEYS = ['rigs', 'sheets', 'weapons'],
  read = f => {
    try {
      return JSON.parse(readFileSync(f, 'utf8'));
    } catch (e) {
      return null; // someone is writing it
    }
  },
  save = (f, o) => {
    writeFileSync(f + '.varvara', f === packed ? spaced(o) : JSON.stringify(o));
    renameSync(f + '.varvara', f);
  };
// as Python writes it, so that only what changes shows in git
const spaced = o =>
  Array.isArray(o)
    ? `[${o.map(spaced).join(', ')}]`
    : o && typeof o === 'object'
      ? `{${Object.entries(o)
          .map(([k, v]) => JSON.stringify(k) + ': ' + spaced(v))
          .join(', ')}}`
      : JSON.stringify(o);
const run = (cmd, args) =>
  new Promise(done => {
    let said = '';
    const c = spawn(cmd, args, { cwd: here });
    for (const s of [c.stdout, c.stderr]) s.on('data', d => (said += d));
    c.on('close', code => done([code, said.trim()]));
  });
const mine = o => JSON.stringify(KEYS.map(k => o[k] && o[k][ID]));
let last = read(file),
  ended = false;
const before = last ? mine(last) : '';
// what the others wrote last, before our own version comes
const watch = setInterval(() => {
  const o = ended ? null : read(file);
  if (o && (art || mine(o) === before)) last = o;
}, 60);
const [code, said] = await run('node', ['bodies.mjs', ID, 'front34', ...(art ? ['--art'] : [])]);
ended = true;
clearInterval(watch);
console.log(said);
if (code || /PLACES DIFFER|NO PIECE/.test(said)) process.exit(1);
if (!art) {
  const now = read(file),
    keep = last || now,
    site = read(packed);
  if (!now || !site) throw new Error('bodies.json cannot be read');
  for (const k of KEYS) {
    now[k] = { ...now[k], ...keep[k], [ID]: now[k][ID] };
    site[k][ID] = now[k][ID];
  }
  save(file, now);
  save(packed, site);
}
// the picture, as pack.py makes them, a little lighter: her pattern is heavy, and the cracks of the icon hide what is lost
const [bad, err] = await run('python', [
  '-c',
  'import sys; from PIL import Image; im = Image.open(sys.argv[1]).convert("RGBA"); print(im.size); im.save(sys.argv[2], "WEBP", quality=int(sys.argv[3]), alpha_quality=92, method=6)',
  resolve(here, `o/bodies/${name}.png`),
  resolve(skins, name + '.webp'),
  art ? '78' : '84'
]);
console.log(err);
if (bad) process.exit(bad);
console.log(
  name + '.webp',
  Math.round(readFileSync(resolve(skins, name + '.webp')).length / 1024) + ' KB',
  '| in the file:',
  Object.keys(read(packed).rigs).join(' ')
);
