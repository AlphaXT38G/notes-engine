// Pictures of Silverine: node silverine-shot.mjs [--art] [--out=name] [--box=x,y,w,h] [--k=1] [--small=.29] [--black] [--only=a,b]
//   [--not=a,b] [--order=main] [--pick=face:shout,handS:open] [--dots] [--bg=#4a4a8c]  ->  o/silverine/<name>.jpg
// --art: in her own art. --small: beside it, at the size of the game, by a violet night then before the pale pink moon. --faces: her four
// faces and her hands. --extra: the things of her table.
import { shoot } from './samurai-shot.mjs';
import { createRequire } from 'node:module';
const need = createRequire(import.meta.url),
  args = process.argv.slice(2);
const flag = (k, d) => {
  const a = args.find(q => q.startsWith('--' + k + '='));
  return a ? a.slice(k.length + 3) : d;
};
process.env.MAXMS = process.env.MAXMS || '100000';
const { RIG, ...film } = need('./silverine-front34.js'),
  V = args.includes('--art') ? need('./silverine-art.js') : film,
  p = { ...V.parts('night') };
const J = RIG.joints,
  W = V.weapon('night'),
  black = args.includes('--black'),
  not = flag('not', '').split(','),
  pick = Object.fromEntries(
    flag('pick', '')
      .split(',')
      .filter(Boolean)
      .map(q => q.split(':'))
  );
p.blade = `<g transform="translate(${J.grip}) rotate(${(J.angle * 180) / Math.PI}) translate(${W.x} ${W.y})">${W.svg}</g>`;
const spare = Object.entries(RIG.swaps).flatMap(([g, S]) => {
  const s = S[pick[g]] || Object.values(S)[0];
  return Object.values(S).filter(n => n !== s);
});
const only = flag('only');
let body = (only ? only.split(',') : RIG.order[flag('order', 'main')].filter(n => !spare.includes(n) && !not.includes(n)))
  .map(n => p[n] || '')
  .join('');
if (args.includes('--dots'))
  body +=
    [J.waist, J.chest, J.neck, J.hat, J.grip, J.gripN, ...J.L, ...J.R, ...J.sword, ...J.near]
      .map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="7" fill="#3f3" stroke="#000"/>`)
      .join('') +
    Object.values(RIG.chains)
      .map(c => `<path d="M${c.pts.map(q => q.join(' ')).join('L')}" stroke="#ff0" stroke-width="4"/>`)
      .join('');
const ALL = [100, -130, 1100, 1630],
  b = flag('box', ALL.join()).split(',').map(Number),
  k = +flag('k', 1),
  s = +flag('small', 0),
  defs = `<defs>${p.defs || ''}</defs>`;
const view = (X, Y, z, [x, y, w, h], bg, id, svg = body, more = '') =>
  `<svg x="${X}" y="${Y}" width="${w * z}" height="${h * z}" viewBox="${x} ${y} ${w} ${h}">` +
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${bg}"/>${more}` +
  (black
    ? `<filter id="${id}"><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"/></filter><g filter="url(#${id})">${svg}</g>`
    : svg) +
  '</svg>';
const bg = flag('bg', black ? '#d8d4e8' : '#4a4a8c'),
  out = `silverine/${flag('out', 'a')}.jpg`;
if (args.includes('--faces')) {
  const H = [440, -120, 290, 640],
    S = [210, 850, 210, 220],
    N = [580, 860, 210, 220];
  const heads = ['calm', 'shout', 'hurt', 'closed'].map((n, i) =>
    view(i * 290 * k, 0, k, H, bg, 'f' + i, p.joint + p.fork + p[RIG.swaps.face[n]])
  );
  const hands = [
    ...['grip', 'fist', 'open'].map(n => [p.foreS + p[RIG.swaps.handS[n]], S]),
    ...['rest', 'grip', 'fist', 'open'].map(n => [p.foreN + p[RIG.swaps.handN[n]], N])
  ].map(([q, B], i) => view((1160 + (i % 4) * 210) * k, ((i / 4) | 0) * 230 * k, k, B, bg, 'h' + i, q));
  await shoot([{ svg: defs + heads.join('') + hands.join(''), w: 2000 * k, h: 640 * k, bg, out }]);
} else if (args.includes('--extra')) {
  let x = 20;
  const E = Object.values(V.extra()).map(e => {
    const g = `<svg x="${x}" y="${640 - e.h}" width="${e.w}" height="${e.h}" viewBox="0 0 ${e.w} ${e.h}">${e.svg}</svg>`;
    x += e.w + 24;
    return g;
  });
  await shoot([{ svg: defs + `<g transform="scale(${k})">${E.join('')}</g>`, w: x * k, h: 660 * k, bg: '#2f2a5c', out }]);
} else {
  const H = ALL[3] * s;
  await shoot([
    {
      svg:
        defs +
        view(0, 0, k, b, bg, 'k1') +
        (s
          ? view(b[2] * k, 0, s, ALL, '#2a2452', 'k2') +
            view(b[2] * k, H, s, ALL, '#4b4290', 'k3', body, '<circle cx="560" cy="640" r="560" fill="#f3cfd9"/>')
          : ''),
      w: b[2] * k + ALL[2] * s,
      h: Math.max(b[3] * k, 2 * H),
      bg: '#2a2452',
      out
    }
  ]);
}
process.exit(0);
