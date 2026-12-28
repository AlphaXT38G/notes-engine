// Pictures of Fuchi: node fuchi-shot.mjs [--out=name] [--box=x,y,w,h] [--k=.6] [--black] [--only=a,b] [--not=a,b]
//   [--pick=face:shout,handS:open] [--order=main] [--weapon=1] [--art] [--dots] [--bg=#3a427f]  ->  o/fuchi/<name>.jpg
//   --faces: his faces and his hands; --extra: the water and the gourd; --small: at the size of the game, by night and before the moon
import { shoot } from './samurai-shot.mjs';
import { createRequire } from 'node:module';
const need = createRequire(import.meta.url),
  args = process.argv.slice(2),
  flag = (k, d) => {
    const a = args.find(q => q.startsWith('--' + k + '='));
    return a ? a.slice(k.length + 3) : d;
  };
process.env.MAXMS = process.env.MAXMS || '100000';
const base = need('./fuchi-front34.js'),
  { RIG } = base,
  V = args.includes('--art') ? need('./fuchi-art.js') : base,
  p = { ...V.parts('night') },
  J = RIG.joints,
  W = V.weapon('night'),
  not = flag('not', '').split(',');
const pick = Object.fromEntries(
    flag('pick', '')
      .split(',')
      .filter(Boolean)
      .map(q => q.split(':'))
  ),
  alt = {};
for (const g in RIG.swaps) for (const k in RIG.swaps[g]) alt[RIG.swaps[g][k]] = g;
p.blade =
  flag('weapon') === '1'
    ? `<g transform="translate(${J.grip[0]} ${J.grip[1]}) rotate(${(J.angle * 180) / Math.PI}) translate(${W.x} ${W.y})">${W.svg}</g>`
    : '';
if (flag('weapon') !== '1' && !pick.handS) pick.handS = 'fist';
const shown = n => !not.includes(n) && (!alt[n] || n === RIG.swaps[alt[n]][pick[alt[n]] || Object.keys(RIG.swaps[alt[n]])[0]]);
const order = flag('only') ? flag('only').split(',') : RIG.order[flag('order', 'main')].filter(shown);
let svg = order.map(n => p[n] || '').join('');
if (args.includes('--dots'))
  svg +=
    [J.waist, J.chest, J.neck, J.hat, J.grip, J.gripN, ...J.L, ...J.R, ...J.sword, ...J.near]
      .map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="7" fill="#3f3" stroke="#000"/>`)
      .join('') +
    Object.values(RIG.chains)
      .map(c => `<path d="M${c.pts.map(q => q.join(' ')).join('L')}" stroke="#ff0" stroke-width="4"/>`)
      .join('');
if (args.includes('--black'))
  svg = `<filter id="k"><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"/></filter><g filter="url(#k)">${svg}</g>`;
const [x, y, w, h] = flag('box', '140,260,980,1260').split(',').map(Number),
  k = +flag('k', 0.6),
  bg = flag('bg', args.includes('--black') ? '#ffffff' : '#39427e'),
  defs = p.defs ? `<defs>${p.defs}</defs>` : '';
if (args.includes('--small')) {
  const s = 450 / 1330,
    c = (X, f, moon) =>
      `<svg x="${X}" y="0" width="${1100 * s}" height="${1400 * s}" viewBox="60 140 1100 1400">` +
      `<rect x="60" y="140" width="1100" height="1400" fill="${f}"/>` +
      `${moon ? '<circle cx="600" cy="860" r="560" fill="#f3cfd9"/>' : ''}${svg}</svg>`;
  await shoot([
    {
      svg: defs + c(0, '#2a2452') + c(1100 * s, '#4b4290', 1),
      w: 2200 * s,
      h: 1400 * s,
      bg: '#2a2452',
      out: `fuchi/${flag('out', 'small')}.jpg`
    }
  ]);
} else if (args.includes('--extra')) {
  let x = 20;
  const E = Object.values(V.extra()).map(e => {
    const g = `<svg x="${x}" y="${560 - e.h}" width="${e.w}" height="${e.h}" viewBox="0 0 ${e.w} ${e.h}">${e.svg}</svg>`;
    x += e.w + 20;
    return g;
  });
  await shoot([
    {
      svg: `${defs}<g transform="scale(${k})">${E.join('')}</g>`,
      w: x * k,
      h: 580 * k,
      bg: '#2f2a5c',
      out: `fuchi/${flag('out', 'extra')}.jpg`
    }
  ]);
} else if (args.includes('--faces')) {
  // his four faces, the dish as it empties, then his hands, each whole
  const z = k / 0.6,
    cell = (x, b, q, k) => `<svg x="${x}" y="0" width="${b[2] * k}" height="${b[3] * k}" viewBox="${b.join(' ')}">${q}</svg>`,
    hb = J2 => {
      const [a, b] = J2 === 'S' ? J.sword[2] : J.near[2];
      return [a - 150, b - 60, 290, 320];
    };
  const top = d => p.hairB + p.hairF + p.neck + d + p.hairN + p.fringe + p.dish;
  const heads = [p.head, p.headShout, p.headHurt, p.headClosed]
    .map((q, i) => cell(i * 420, [226, 320, 460, 420], top(q) + (i === 1 ? p.dishLow : i === 2 ? p.dishDry : p.glint), 0.9))
    .join('');
  const hands = [
    ['foreS', 'handS', 'S'],
    ['foreS', 'handSFist', 'S'],
    ['foreS', 'handSOpen', 'S'],
    ['foreN', 'handN', 'N'],
    ['foreN', 'handNGrip', 'N'],
    ['foreN', 'handNFist', 'N'],
    ['foreN', 'handNOpen', 'N']
  ]
    .map(([a, h, b], i) => cell(i * 240, hb(b), p[a] + p[h], 0.82))
    .join('');
  await shoot([
    {
      svg: `${defs}<g transform="scale(${z})">${heads}<g transform="translate(0 390)">${hands}</g></g>`,
      w: 1680 * z,
      h: 660 * z,
      bg,
      out: `fuchi/${flag('out', 'faces')}.jpg`
    }
  ]);
} else await shoot([{ svg: defs + svg, w: w * k, h: h * k, box: `${x} ${y} ${w} ${h}`, bg, out: `fuchi/${flag('out', 'a')}.jpg` }]);
process.exit(0);
