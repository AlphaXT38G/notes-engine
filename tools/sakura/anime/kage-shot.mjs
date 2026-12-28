// Pictures of Kage: node kage-shot.mjs [--out=name] [--box=x,y,w,h] [--k=1] [--black] [--only=a,b] [--bg=#3a427f]  ->  o/kage/<name>.jpg
import { shoot } from './samurai-shot.mjs';
import { createRequire } from 'node:module';
const need = createRequire(import.meta.url), args = process.argv.slice(2), flag = (k, d) => { const a = args.find(q => q.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
process.env.MAXMS = process.env.MAXMS || '55000';
const V = need('./kage-front34.js'), p = V.parts ? V.parts('night') : V.draw(), order = flag('only') ? flag('only').split(',') : V.RIG ? V.RIG.order[flag('order', 'main')] : 'neck thighL shinL hips thighR shinR chest belly hips'.split(' ');
const [x, y, w, h] = flag('box', '150,230,760,1300').split(',').map(Number), k = +flag('k', 1), sw = (V.RIG && V.RIG.swaps) || {}, pick = n => { const [a, s] = n.split(':'); return sw[a] ? p[sw[a][s] || sw[a][Object.keys(sw[a])[0]]] : p[a]; };
const J = V.RIG ? V.RIG.joints : V.J, dots = args.includes('--dots') ? [J.waist, J.chest, J.neck, J.hat, ...J.L, ...J.R, ...J.sword, ...J.near].map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="6" fill="#3f3" stroke="#000"/>`).join('') : '';
if (V.weapon) { const W = V.weapon('night'); p.blade = `<g transform="translate(${J.grip[0]} ${J.grip[1]}) rotate(${J.angle * 180 / Math.PI}) translate(${W.x} ${W.y})">${W.svg}</g>`; }
const spare = flag('only') ? [] : Object.values(sw).flatMap(g => { const v = Object.values(g); return v.filter(n => n !== v[0]); }); // of each group, only the first drawing
let svg = (p.defs ? `<defs>${p.defs}</defs>` : '') + order.map(n => spare.includes(n) ? '' : pick(n) || '').join('') + dots;
if (args.includes('--black')) svg = `<filter id="k"><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"/></filter><g filter="url(#k)">${svg}</g>`;
await shoot([{ svg, w: w * k, h: h * k, box: `${x} ${y} ${w} ${h}`, bg: flag('bg', args.includes('--black') ? '#d8d4e8' : '#4a4a8c'), out: `kage/${flag('out', 'a')}.jpg` }]);
process.exit(0);
