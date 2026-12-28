// Pictures of Utsubo: node utsubo-shot.mjs [--art] [--out=name] [--box=x,y,w,h] [--k=1] [--small=.31] [--black] [--only=a,b]
//   [--order=main] [--swap=headShout,...] [--bg=#4a4a8c]  ->  o/utsubo/<name>.jpg
// --art: in her own art. --small: beside it, at the size of the game, by a violet night then before the pale pink moon.
import { shoot } from './samurai-shot.mjs';
import { createRequire } from 'node:module';
const need = createRequire(import.meta.url),
  args = process.argv.slice(2);
const flag = (k, d) => {
  const a = args.find(q => q.startsWith('--' + k + '='));
  return a ? a.slice(k.length + 3) : d;
};
process.env.MAXMS = process.env.MAXMS || '240000';
const { RIG, ...film } = need('./utsubo-front34.js'),
  V = args.includes('--art') ? need('./utsubo-art.js') : film,
  p = V.parts('night');
const J = RIG.joints,
  W = V.weapon('night'),
  black = args.includes('--black'),
  swap = flag('swap', '').split(',');
p.blade = `<g transform="translate(${J.grip}) rotate(${(J.angle * 180) / Math.PI}) translate(${W.x} ${W.y})">${W.svg}</g>`;
// of each group of drawings, only the one asked for, or the first
const spare = Object.values(RIG.swaps).flatMap(g => {
  const v = [...new Set(Object.values(g))],
    s = v.find(n => swap.includes(n)) || v[0];
  return v.filter(n => n !== s);
});
const only = flag('only'),
  body = (only ? only.split(',') : RIG.order[flag('order', 'main')].filter(n => !spare.includes(n))).map(n => p[n] || '').join('');
const ALL = [160, -90, 1040, 1590],
  b = flag('box', ALL.join()).split(',').map(Number),
  k = +flag('k', 1),
  s = +flag('small', 0);
const view = (X, Y, z, [x, y, w, h], bg, id) =>
  `<svg x="${X}" y="${Y}" width="${w * z}" height="${h * z}" viewBox="${x} ${y} ${w} ${h}">` +
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${bg}"/>` +
  (black
    ? `<filter id="${id}"><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"/></filter><g filter="url(#${id})">${body}</g>`
    : body) +
  '</svg>';
const large = view(0, 0, k, b, flag('bg', black ? '#d8d4e8' : '#4a4a8c'), 'k1'),
  H = ALL[3] * s;
await shoot([
  {
    svg:
      `<defs>${p.defs || ''}</defs>` +
      large +
      (s ? view(b[2] * k, 0, s, ALL, '#2a2452', 'k2') + view(b[2] * k, H, s, ALL, '#f3cfd9', 'k3') : ''),
    w: b[2] * k + ALL[2] * s,
    h: Math.max(b[3] * k, 2 * H),
    bg: '#2a2452',
    out: `utsubo/${flag('out', 'a')}.jpg`
  }
]);
process.exit(0);
