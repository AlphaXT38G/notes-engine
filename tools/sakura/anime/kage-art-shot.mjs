// Pictures of Kage in her own art: node kage-art-shot.mjs [--out=name] [--box=x,y,w,h] [--k=1] [--only=a,b] [--swap=headShout,...]  ->  o/kage-art/<name>.jpg
// The night on the left, large; at the size of the game on the right, by night then before the pale moon (--small=0: only the large one).
import { shoot } from './samurai-shot.mjs';
import { createRequire } from 'node:module';
const need = createRequire(import.meta.url), args = process.argv.slice(2), flag = (k, d) => { const a = args.find(q => q.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
process.env.MAXMS = process.env.MAXMS || '240000';
const { RIG } = need('./kage-front34.js'), V = need('./kage-art.js'), p = V.parts('night'), swap = flag('swap', '').split(','), sw = RIG.swaps, J = RIG.joints, order = flag('only') ? flag('only').split(',') : RIG.order[flag('order', 'main')];
if (V.weapon) { const W = V.weapon('night'); p.blade = `<g transform="translate(${J.grip[0]} ${J.grip[1]}) rotate(${J.angle * 180 / Math.PI}) translate(${W.x} ${W.y})">${W.svg}</g>`; }
const hidden = flag('only') ? [] : Object.values(sw).flatMap(g => { const v = [...new Set(Object.values(g))], s = v.find(n => swap.includes(n)) || v[0]; return v.filter(n => n !== s); });
const [x, y, w, h] = flag('box', '20,210,1180,1290').split(',').map(Number), k = +flag('k', 1), s = +flag('small', .3), body = order.map(n => hidden.includes(n) ? '' : p[n] || '').join('');
const night = '#2a2452', pale = '#f3cfd9', all = [20, 210, 1180, 1290], sw_ = s ? all[2] * s : 0, H = Math.max(h * k, s ? all[3] * s * 2 : 0), W = w * k + sw_;
const at = (X, Y, z, b, bg) => `<svg x="${X}" y="${Y}" width="${b[2] * z}" height="${b[3] * z}" viewBox="${b.join(' ')}"><rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" fill="${bg}"/>${body}</svg>`;
await shoot([{ svg: `<defs>${p.defs}</defs>` + at(0, 0, k, [x, y, w, h], flag('bg', night)) + (s ? at(w * k, 0, s, all, night) + at(w * k, all[3] * s, s, all, pale) : ''), w: W, h: H, bg: night, out: `kage-art/${flag('out', 'a')}.jpg` }]);
process.exit(0);
