// Pictures of Arnaud: node arnaud-shot.mjs [--out=name] [--box=x,y,w,h] [--k=1] [--black] [--only=a,b] [--not=a,b]
//   [--pick=face:shout,handS:open] [--order=main] [--weapon=0] [--art] [--dots] [--bg=#3a427f]  ->  o/arnaud/<name>.jpg
//   --set: the whole, black on white, the head, the hand; --faces: his faces and his hands; --extra: what he throws;
//   --small: at the size of the game, by night and before the moon
import { shoot } from './samurai-shot.mjs';
import { createRequire } from 'node:module';
const need = createRequire(import.meta.url),
  args = process.argv.slice(2),
  flag = (k, d) => {
    const a = args.find(q => q.startsWith('--' + k + '='));
    return a ? a.slice(k.length + 3) : d;
  };
process.env.MAXMS = process.env.MAXMS || '240000';
const { RIG } = need('./arnaud-front34.js'),
  V = need(args.includes('--art') ? './arnaud-art.js' : './arnaud-front34.js'),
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
if (flag('weapon') !== '0')
  p.blade =
    `<g transform="translate(${J.grip[0]} ${J.grip[1]}) rotate(${(J.angle * 180) / Math.PI}) translate(${W.x} ${W.y})">` + `${W.svg}</g>`;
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
const [x, y, w, h] = flag('box', '-560,-120,1720,1640').split(',').map(Number),
  k = +flag('k', 0.7),
  bg = flag('bg', args.includes('--black') ? '#ffffff' : '#39427e'),
  defs = p.defs ? `<defs>${p.defs}</defs>` : '';
if (args.includes('--small')) {
  const s = 450 / 1500,
    c = (X, f, moon) =>
      `<svg x="${X}" y="0" width="${1700 * s}" height="${1660 * s}" viewBox="-560 -130 1700 1660">` +
      `<rect x="-560" y="-130" width="1700" height="1660" fill="${f}"/>` +
      `${moon ? '<circle cx="480" cy="760" r="620" fill="#f3cfd9"/>' : ''}${svg}</svg>`;
  await shoot([
    {
      svg: defs + c(0, '#2a2452') + c(1700 * s, '#4b4290', 1),
      w: 3400 * s,
      h: 1660 * s,
      bg: '#2a2452',
      out: `arnaud/${flag('out', 'small')}.jpg`
    }
  ]);
} else if (args.includes('--extra')) {
  let x = 20;
  const E = Object.values(V.extra ? V.extra() : need('./arnaud-front34.js').extra()).map(e => {
    const g = `<svg x="${x}" y="${640 - e.h}" width="${e.w}" height="${e.h}" viewBox="0 0 ${e.w} ${e.h}">${e.svg}</svg>`;
    x += e.w + 20;
    return g;
  });
  await shoot([{ svg: defs + E.join(''), w: x, h: 660, bg: '#2f2a5c', out: `arnaud/${flag('out', 'extra')}.jpg` }]);
} else if (args.includes('--faces')) {
  // his four faces, then his hands, each whole
  const cell = (x, b, q, k) => `<svg x="${x}" y="0" width="${b[2] * k}" height="${b[3] * k}" viewBox="${b.join(' ')}">${q}</svg>`,
    H = [400, 130, 260, 250],
    S = [200, 740, 210, 200],
    N = [570, 770, 210, 230];
  const heads = ['head', 'headShout', 'headHurt', 'headClosed']
    .map((n, i) => cell(i * 624, H, p.hairS + p.neck + p.collar + p[n] + p.hairN + p.hat, 2.4))
    .join('');
  const hands = [
    ['foreS', 'handS', S],
    ['foreS', 'handSFist', S],
    ['foreS', 'handSOpen', S],
    ['foreN', 'handN', N],
    ['foreN', 'handNGrip', N],
    ['foreN', 'handNFist', N],
    ['foreN', 'handNOpen', N]
  ]
    .map(([a, h, b], i) => cell(i * 356, b, p[h] + p[a], 1.66))
    .join('');
  await shoot([
    { svg: defs + heads + `<g transform="translate(0 610)">${hands}</g>`, w: 2496, h: 1000, bg, out: `arnaud/${flag('out', 'faces')}.jpg` }
  ]);
} else if (args.includes('--set')) {
  const o = flag('out', 'set'),
    one = (n, b, k, bg = '#39427e', q = svg) => ({
      svg: defs + q,
      w: b[2] * k,
      h: b[3] * k,
      box: b.join(' '),
      bg,
      out: `arnaud/${o}-${n}.jpg`
    });
  const dark = `<filter id="k"><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"/></filter><g filter="url(#k)">${svg}</g>`;
  await shoot([
    one('all', [-560, -120, 1720, 1640], 0.8),
    one('black', [-560, -120, 1720, 1640], 0.4, '#ffffff', dark),
    one('head', [270, -110, 840, 600], 1.6),
    one('hand', [120, 730, 420, 260], 2.4),
    one('legs', [300, 980, 520, 520], 1.6)
  ]);
} else await shoot([{ svg: defs + svg, w: w * k, h: h * k, box: `${x} ${y} ${w} ${h}`, bg, out: `arnaud/${flag('out', 'a')}.jpg` }]);
process.exit(0);
