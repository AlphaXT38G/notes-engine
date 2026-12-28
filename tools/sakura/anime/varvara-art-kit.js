// The pens of Varvara's own art: an icon. Gold leaf laid in squares on red bole, burnished, cracked by the centuries; on it, egg tempera:
// cinnabar, azurite, malachite, the brown cherry of a mourner's veil. The flesh is painted from the dark to the light, on a ground of
// olive earth, and ends in a few strokes of pure white. Behind her head, a halo engraved in the gold.
// Same names as varvara-kit.js (its pens() makes them, from the colours, the `piece` and the lights given here), so the same shapes.
//   defs(): the leaf, the hatching and the cracks, once for the sheet; halo(): the piece behind her head, that the film look leaves empty.
const V = require('./varvara-kit.js');
const { F, path, flat, outline, ink, rim, ribbon, rnd } = V,
  PI = Math.PI;
const INK = '#2a110f',
  WHITE = '#fffbee',
  BOLE = '#9b3a22';

const m = (c, cj, co, cn, cl = WHITE, fr = BOLE) => ({ c, cj, co, cn, cl, fr, t: INK });
const MAT = {
  BL: { ...m('#d69c3a', '#f0c662', '#a5651f', '#5f2f12', '#fff4c6'), leaf: 1, edge: '#fff0bb' }, // what was black lacquer: gold leaf
  VR: m('#7c2023', '#a63c2f', '#4d1219', '#2a0a10', '#f6c79a'), // what was vermilion: the cherry of the veil
  VF: m('#64191f', '#7c2023', '#40101a', '#2a0a10', '#e0a884'),
  GO: m('#2c6157', '#6f9f86', '#1a403f', '#0f282b', '#eefadf', '#c98a3c'), // the lips: malachite, so that they part one gold from another
  WD: m('#c0935a', '#ecd09a', '#84633a', '#4a3521', WHITE, '#b0563a'),
  WF: m('#97744a', '#c5a26c', '#63492e', '#38271b', '#f3e6c8', '#8e4632'),
  FL: m('#c0935a', '#ecd09a', '#84633a', '#4a3521', WHITE, '#b0563a'),
  HD: { ...m('#9a6a3a', '#cf9d5c', '#5e3c22', '#362015', '#fff0cf'), vein: '#4a2c1a' },
  ST: { ...m('#8f9a98', '#d5dbd0', '#53605f', '#26363a', '#ffffff', '#c98a3c'), rf: '#6f8f96' }, // silver leaf, gone grey
  IR: m('#4a4a44', '#7b796a', '#2c2d2b', '#171717'),
  HOLE: '#140807'
};
const PAINT = {
  red: '#b52a1c',
  coral: '#d9552f',
  pale: '#f4bd88',
  wine: '#5c1117',
  gold: '#e2ab45',
  light: '#ffeeb4',
  brown: '#7b4a1c',
  black: '#16292f',
  night: '#28505a',
  deep: '#1f4650',
  sky: '#6fa3a2'
};
// on the gold: leaves of malachite; on the cherry: leaves of gold
const LEAVES = {
  LG: { a: '#2f6a50', b: '#1b433a', e: '#cfe3b0' },
  LB: { a: '#d69c3a', b: '#8c5420', e: '#fff0bb' }
};
const FACE = {
  base: '#c89c62',
  lit: '#f0d6a2',
  shade: '#8b6f41',
  deep: '#574628',
  line: '#2a110f',
  hair: '#2b1014',
  hairlit: '#8a4530',
  lip: '#a32c1e',
  liplit: '#e07a55',
  cheek: '#b8452b',
  white: WHITE,
  eye: '#190a08'
};

let nb = 0;
const J = a => (Array.isArray(a) ? a : a ? [a] : []);
// ---------- a piece: its ground (leaf or earth), its tones, each hatched as tempera is, what is painted on it, the cracks over all
const piece = (L, M, o = {}) => {
  const O = L.P ? L : outline(L),
    d = path(O.P),
    id = 'va' + ++nb,
    shape = s => (typeof s === 'string' ? s : flat(s)),
    all = (k, c, op) =>
      J(o[k])
        .map(s => F(shape(s), c, op))
        .join(''),
    X = O.P.map(p => p[0]),
    Y = O.P.map(p => p[1]),
    size = Math.max(Math.max(...X) - Math.min(...X), Math.max(...Y) - Math.min(...Y));
  return (
    `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">` +
    F(d, M.c) +
    (M.leaf ? F(d, 'url(#vaLeaf)') : '') +
    (o.under || '') +
    all('lit', M.cj, M.leaf ? 0.5 : 1) +
    all('lit', 'url(#vaLight)') +
    all('shade', M.co) +
    all('shade', 'url(#vaDark)') +
    all('deep', M.cn) +
    all('bright', M.cl) +
    (o.over || '') +
    J(o.lines)
      .map(([l, q, c]) => F(V.stroke(l, q || 4, { a: 0.3, b: 0.1 }), c || INK))
      .join('') +
    // at the edges the leaf is worn down to its bole; on the side of the light, one line of white
    (o.warm === 0 ? '' : F(rim(O, (o.warm || 4.4) * 0.9, 0.9, 0.3, 0.45), M.fr, 0.85)) +
    (o.moon === 0 ? '' : F(rim(O, (o.moon || 7) * 0.6), M.cl, 0.95)) +
    (o.top || '') +
    (size > 60 && o.as !== 'steel' ? F(d, 'url(#vaCrack)') : '') +
    '</g>' +
    (o.w === 0 ? '' : F(ink(O, (o.w || 5.4) * 0.86, 0.6), INK))
  );
};

// ---------- the lights of a turned thing: its sides sink into brown in fine hatching; then lines of white lead, side by side, that follow
// its outline, as light is laid on a sleeve of the Mother of God
const lacquer = (T, a, b, o) => {
  const { long } = o,
    a0 = o.top === undefined ? a : o.top,
    t0 = o.t === undefined ? -0.86 : o.t,
    w = o.w || 6.5,
    [u, v] = o.run || [0.06, 0.72];
  const side = t => T.strip(q => t + 0.04 * Math.sin(q * 6), PI / 2, a0, b);
  return (
    F(side(0.6), '#4a1d10', 0.34) +
    F(side(0.6), 'url(#vaDark)') +
    F(side(1.02), '#35120e', 0.4) +
    F(T.strip(-PI / 2, -1.3, a0, b), '#4a1d10', 0.3) +
    (o.low === 0 ? '' : F(T.band(a + (b - a) * (o.low || 0.86), b), '#3a140e', 0.32)) +
    (o.high ? F(T.band(a, a + (b - a) * o.high), '#3a140e', 0.4) : '') +
    F(long(0.02, 0.98, t0, 0, w * 2.6), '#fff2bd', 0.2) +
    F(long(0.04, 0.9, t0, 0, w * 1.5), '#fff2bd', 0.24) +
    F(
      long(u, v, t0, 0, w * 0.42) +
        long(u + 0.05, v - 0.1, t0, w * 1.3, w * 0.24) +
        long(u + 0.1, v - 0.24, t0, w * 2.4, w * 0.18) +
        long(u + 0.03, v - 0.04, t0, -w * 1.1, w * 0.2),
      WHITE,
      0.96
    ) +
    (o.run ? '' : F(long(0.8, 0.95, t0, 0, w * 0.34) + long(0.82, 0.92, t0, w * 1.3, w * 0.2), WHITE, 0.9)) +
    F(long(0.1, 0.9, 1.2, 0, w * 0.3), '#ffd98a', 0.6)
  );
};

const PENS = V.pens(MAT, PAINT, piece, { lacquer, chip: ['#f2e6c6', BOLE, '#4d1a12'] });
const KIT = { ...V, INK, MAT, PAINT, FACE, LEAVES, piece, ...PENS, art: 1 };

// ---------- her halo: a disc of gold, burnished; in it a wreath of rowan drawn with a point, two rows of punched dots, seven small
// discs of cinnabar, one for each of the seven she was; its edge is a line of cinnabar and one of white
const halo = () => {
  const cx = 552,
    cy = 250,
    R = 205,
    P = require('./varvara-pattern.js')(KIT),
    disc = (r, c, more = '') => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}" ${more}/>`,
    ring = (r, w, c, op = 1) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}" opacity="${op}"/>`,
    at = (a, r) => [cx + Math.cos(a) * r, cy + Math.sin(a) * r],
    dots = (n, r, q, from = 0) =>
      [...Array(n)]
        .map((_, i) => {
          const [x, y] = at(from + (i / n) * 2 * PI, r);
          return (
            `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${q}" fill="#6b3512"/>` +
            `<circle cx="${(x + q * 0.35).toFixed(1)}" cy="${(y + q * 0.4).toFixed(1)}" r="${(q * 0.62).toFixed(1)}" fill="#ffeeb0"/>`
          );
        })
        .join('');
  let rays = '';
  for (let i = 0; i < 120; i++) {
    const a = (i / 120) * 2 * PI,
      r = i % 5 === 0 ? 142 : i % 2 ? 126 : 134;
    rays += ribbon([
      [...at(a, 96), 0.5],
      [...at(a, r - 8), i % 5 ? 0.7 : 1.5],
      [...at(a, r), 0.3]
    ]);
  }
  // the wreath: seven sprays that follow one another round it, cut in the gold: a dark line, a light beside it
  const GRAVE = { a: '#b87a28', b: '#8a4f1b', e: '#ffe9a4' };
  let wreath = '';
  for (let i = 0; i < 7; i++) {
    const a0 = -PI / 2 + ((i + 0.5) / 7) * 2 * PI,
      f = (x, y) => at(a0 + x / 168, 168 + y);
    wreath +=
      P.rowan(
        f,
        [
          [-60, 6],
          [-24, -8],
          [12, 4],
          [52, -4]
        ],
        8,
        19,
        GRAVE,
        { w: 2.4 }
      ) + P.berries(f, 58, -14, 4, 4.6, { seed: 3 + i, wide: 0.8, stalk: '#6b3512' });
  }
  const seven = [...Array(7)]
    .map((_, i) => {
      const [x, y] = at(-PI / 2 + (i / 7) * 2 * PI, 168);
      return [
        [15.5, INK],
        [14, '#f7dc8c'],
        [11, INK],
        [9.8, PAINT.red],
        [3.4, WHITE]
      ]
        .map(([r, c]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${c}"/>`)
        .join('');
    })
    .join('');
  const id = 'vaHalo',
    lost = f => PENS.chip(f, 0, 0, 10, 4, { long: 1.9 }),
    put = (a, r) => {
      const [x, y] = at(a, r);
      return (u, v) => [x + u, y + v];
    };
  return (
    `<clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath><g clip-path="url(#${id})">` +
    disc(R, MAT.BL.c) +
    disc(R, 'url(#vaLeaf)') +
    disc(R, 'url(#vaGlow)') +
    ring(168, 52, '#8a4f1b', 0.28) +
    F(rays, '#8a4f1b', 0.9) +
    ring(142.5, 1.6, '#6b3512') +
    ring(145, 1.2, '#ffeeb0') +
    dots(72, 149.5, 2.1) +
    wreath +
    seven +
    dots(84, 188, 2.1) +
    ring(193, 1.6, '#6b3512') +
    ring(R - 4, 8, PAINT.red) +
    ring(R - 9, 1.8, WHITE) +
    lost(put(-0.62, 196)) +
    PENS.chip(put(-2.5, 176), 0, 0, 7, 9, { long: 1.6, a: 0.7 }) +
    PENS.chip(put(3.5, 200), 0, 0, 8, 2, { long: 1.8, a: -1 }) +
    disc(R, 'url(#vaCrack)') +
    '</g>' +
    ring(R, 4, INK)
  );
};

const defs = () => {
  const r = rnd(17);
  // the leaf: squares of beaten gold, no two of the same tone; where they overlap, a line twice as rich
  const S = 58,
    N = 4;
  let leaf = '';
  const TONE = ['#e6b04c', '#cf9232', '#dda642', '#c88a2c', '#eabb5c'];
  for (let i = 0; i < N; i++)
    for (let j = 0; j < N; j++)
      leaf += `<rect x="${i * S}" y="${j * S}" width="${S}" height="${S}" fill="${TONE[(i * 2 + j * 3 + ((i * j) % 3)) % 5]}" opacity=".8"/>`;
  for (let i = 0; i < N; i++)
    leaf +=
      `<path d="M${i * S + 1.5} 0V${N * S}M0 ${i * S + 1.5}H${N * S}" stroke="#f6d27c" stroke-width="2.4" opacity=".75"/>` +
      `<path d="M${i * S + 3.6} 0V${N * S}M0 ${i * S + 3.6}H${N * S}" stroke="#8a4f1b" stroke-width=".9" opacity=".7"/>`;
  // rubbed through: the red of the bole
  for (let i = 0; i < 26; i++) {
    const x = 6 + r() * (N * S - 12),
      y = 6 + r() * (N * S - 12),
      l = 2 + r() * 7;
    leaf += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}l${(l * (r() - 0.5)).toFixed(1)} ${l.toFixed(1)}" stroke="${BOLE}" stroke-width="${(0.8 + r() * 1.6).toFixed(1)}" stroke-linecap="round" opacity=".6"/>`;
  }
  // the cracks: a net whose knots are shaken, some of its threads left out; it meets itself from one tile to the next
  const G = 9,
    C = 22,
    W = G * C,
    k = [...Array(G)].map(() => [...Array(G)].map(() => [(r() - 0.5) * C * 0.9, (r() - 0.5) * C * 0.9])),
    knot = (i, j) => {
      const q = k[(i + G) % G][(j + G) % G];
      return [i * C + q[0], j * C + q[1]];
    };
  let net = '';
  for (let i = -1; i <= G; i++)
    for (let j = -1; j <= G; j++)
      for (const [u, v, less] of [
        [1, 0, 0.42],
        [0, 1, 0.16]
      ]) {
        // the same choice on both sides of the tile
        const q = Math.sin(((i + G) % G) * 12.9 + ((j + G) % G) * 78.2 + u * 37.7) * 43758.5;
        if (q - Math.floor(q) < less) continue;
        const a = knot(i, j),
          b = knot(i + u, j + v),
          z = (q * 7 - Math.floor(q * 7) - 0.5) * 7,
          mid = [(a[0] + b[0]) / 2 + v * z, (a[1] + b[1]) / 2 + u * z];
        net += `M${a.map(n => n.toFixed(1)).join(' ')}L${mid.map(n => n.toFixed(1)).join(' ')}L${b.map(n => n.toFixed(1)).join(' ')}`;
      }
  const hatch = (id, c, op, a, gap, w) =>
    `<pattern id="${id}" width="${gap}" height="${gap}" patternUnits="userSpaceOnUse" patternTransform="rotate(${a})">` +
    `<rect width="${gap}" height="${w}" fill="${c}" opacity="${op}"/></pattern>`;
  return (
    `<pattern id="vaLeaf" width="${N * S}" height="${N * S}" patternUnits="userSpaceOnUse" patternTransform="rotate(-4)">${leaf}</pattern>` +
    `<pattern id="vaCrack" width="${W}" height="${W}" patternUnits="userSpaceOnUse" patternTransform="rotate(7)">` +
    `<path d="${net}" transform="translate(.9 .9)" fill="none" stroke="#fff3cf" stroke-width=".7" opacity=".32"/>` +
    `<path d="${net}" fill="none" stroke="#2a0f0a" stroke-width=".95" opacity=".55"/></pattern>` +
    hatch('vaLight', WHITE, 0.3, -58, 4.6, 1) +
    hatch('vaDark', '#2a0f0a', 0.34, -58, 4.4, 1.2) +
    `<radialGradient id="vaGlow" cx=".38" cy=".3" r=".75"><stop offset="0" stop-color="#fff3bf" stop-opacity=".75"/>` +
    `<stop offset=".5" stop-color="#fff3bf" stop-opacity="0"/><stop offset="1" stop-color="#5f2f12" stop-opacity=".45"/></radialGradient>`
  );
};
module.exports = { ...KIT, defs, halo };
