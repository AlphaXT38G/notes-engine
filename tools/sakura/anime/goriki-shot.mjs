// Pictures of the giant: node goriki-shot.mjs [--out=name] [--box=x,y,w,h] [--k=1] [--black] [--only=a,b] [--not=a,b] [--dots] [--weapon] [--order=main] [--pick=face:shout,handS:open]  ->  o/goriki/<name>.jpg
import { shoot } from './samurai-shot.mjs';
import { createRequire } from 'node:module';
const need = createRequire(import.meta.url), args = process.argv.slice(2), flag = (k, d) => { const a = args.find(q => q.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
process.env.MAXMS = process.env.MAXMS || '55000';
const V = need(`./goriki-${flag('side', 'front34')}.js`), p = V.parts('night'), R = V.RIG, J = R.joints, W = V.weapon && V.weapon('night');
const alt = {}, pick = Object.fromEntries((flag('pick', '') || '').split(',').filter(Boolean).map(q => q.split(':')));
for (const g in R.swaps) for (const k in R.swaps[g]) alt[R.swaps[g][k]] = g;
const [x, y, w, h] = flag('box', '-60,-290,1260,1800').split(',').map(Number), k = +flag('k', .7), not = flag('not', '').split(',');
const frame = (q, a) => `translate(${q[0]} ${q[1]}) rotate(${a * 180 / Math.PI})`;
const draw = n => { if (not.includes(n)) return ''; if (n === 'blade') return args.includes('--weapon') && W ? `<g transform="${frame(J.grip, J.angle)}"><g transform="translate(${W.x} ${W.y})">${W.svg}</g></g>` : ''; const g = alt[n]; if (g && !flag('only') && n !== R.swaps[g][pick[g] || Object.keys(R.swaps[g])[0]]) return ''; const P = R.pieces[n], c = P && P.chain && R.chains[P.chain]; if (c && c.on === 'BLADE') return args.includes('--weapon') ? `<g transform="${frame(J.grip, J.angle)}">${p[n]}</g>` : ''; return p[n] || ''; };
const order = flag('only') ? flag('only').split(',') : R.order[flag('order', Object.keys(R.order)[0])];
let svg = (p.defs ? `<defs>${p.defs}</defs>` : '') + order.map(draw).join('');
if (args.includes('--dots')) svg += [J.waist, J.chest, J.neck, J.grip, J.gripN, ...J.L, ...J.R, ...J.sword, ...J.near].map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="9" fill="#3f3" stroke="#000"/>`).join('') + Object.values(R.chains).map(c => c.on === 'BLADE' ? '' : `<path d="M${c.pts.map(q => q.join(' ')).join('L')}" stroke="#ff0" stroke-width="4"/>`).join('');
if (args.includes('--black')) svg = `<filter id="k"><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"/></filter><g filter="url(#k)">${svg}</g>`;
await shoot([{ svg, w: w * k, h: h * k, box: `${x} ${y} ${w} ${h}`, bg: flag('bg', args.includes('--black') ? '#d8d4e8' : '#39427e'), out: `goriki/${flag('out', 'a')}.jpg` }]);
process.exit(0);
