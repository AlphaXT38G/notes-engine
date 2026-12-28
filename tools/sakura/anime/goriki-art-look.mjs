// Pictures of the lantern, large: node goriki-art-look.mjs faces|club|small|<piece,piece+piece...>  ->  o/goriki/art-<name>.jpg
//   small: as large as in the game, before the night and before the pale moon.
import { shoot } from './samurai-shot.mjs';
import { createRequire } from 'node:module';
process.env.MAXMS = process.env.MAXMS || '240000';
const V = createRequire(import.meta.url)('./goriki-art.js'), p = V.parts(), R = V.RIG, J = R.joints, w = V.weapon(), what = process.argv[2] || 'faces', defs = `<defs>${p.defs}</defs>`, NIGHT = '#1b1440';
const all = (pick = {}) => { const off = new Set(); for (const g in R.swaps) for (const n of Object.values(R.swaps[g])) if (n !== R.swaps[g][pick[g] || Object.keys(R.swaps[g])[0]]) off.add(n); const at = `translate(${J.grip}) rotate(${J.angle})`; return R.order.main.map(n => off.has(n) ? '' : n === 'blade' ? `<g transform="${at}"><g transform="translate(${w.x} ${w.y})">${w.svg}</g></g>` : R.pieces[n].chain && R.chains[n].on === 'BLADE' ? `<g transform="${at}">${p[n]}</g>` : p[n]).join(''); };
let s;
if (what === 'faces') s = { svg: Object.values(R.swaps.face).map((n, i) => `<g transform="translate(${i % 2 * 440} ${(i >> 1) * 640})">${p.beard + p[n] + p.horns + p.crest}</g>`).join(''), w: 1100, h: 1600, box: '170 -280 880 1280' };
else if (what === 'club') s = { svg: w.svg, w: w.w, h: w.h };
else if (what === 'small') s = { svg: `<rect x="1300" y="-400" width="1400" height="2000" fill="#2a1d52"/><circle cx="2050" cy="500" r="720" fill="#f3c9d6"/>` + all() + `<g transform="translate(1500 0)">${all({ face: 'shout', handN: 'open' })}</g>`, w: 1025, h: 520, box: '-1080 -380 3900 1980' };
else { const L = what.split(','), B = L.map(q => q.split('+').map(n => R.pieces[n].rect)).map(r => [Math.min(...r.map(q => q[0])), Math.min(...r.map(q => q[1])), Math.max(...r.map(q => q[0] + q[2])), Math.max(...r.map(q => q[1] + q[3]))]), per = Math.ceil(Math.sqrt(L.length)), cw = Math.max(...B.map(b => b[2] - b[0])) + 20, ch = Math.max(...B.map(b => b[3] - b[1])) + 20, rows = Math.ceil(L.length / per), k = Math.min(1500 / (cw * per), 1500 / (ch * rows));
  s = { svg: L.map((q, i) => `<svg x="${i % per * cw}" y="${(i / per | 0) * ch}" width="${cw}" height="${ch}" viewBox="${B[i][0] - 10} ${B[i][1] - 10} ${cw} ${ch}">${q.split('+').map(n => p[n]).join('')}</svg>`).join(''), w: per * cw * k, h: rows * ch * k, box: `0 0 ${per * cw} ${rows * ch}` }; }
await shoot([{ ...s, svg: defs + s.svg, bg: process.argv[4] || NIGHT, out: `goriki/art-${process.argv[3] || (/^\w+$/.test(what) ? what : 'pieces')}.jpg` }]);
process.exit(0);
