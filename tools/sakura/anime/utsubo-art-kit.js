// The pens of Utsubo's own art: a plate out of an old herbarium. Washes of watercolour on paper, fine lines engraved along the forms,
// ink of iron gall; then each piece cut out of its sheet, with the pale paper left around it and a thread of gold at the edge.
// Same names as utsubo-kit.js (its pens() makes them, from the colours, the `piece` and the engraving given here), so the same shapes.
//   defs(): the filters and hatchings, once for the sheet; cut(svg), fine(svg), flatPaper(svg): what is done to a whole piece, below.
const U = require('./utsubo-kit.js');
const { F, path, clamp, mix, sm, far, flat, outline, ink, rim, stroke } = U,
  PI = Math.PI,
  INK = '#33202e',
  GOLD = '#d3a445',
  PAPER = '#f4ead0';

// the washes: the colour, where it is thin (the paper shows), where it is laid twice, where it is darkest, the bare paper
const m = (c, cj, co, cn, cl, t = INK) => ({ c, cj, co, cn, cl, fr: GOLD, t });
const MAT = {
  IV: m('#ead9bd', '#f8efd8', '#c5ad98', '#917a80', '#fffbec'),
  BK: m('#ab9ca6', '#d2c6c0', '#7c6d85', '#54465f', '#efe7da'),
  BD: m('#93859a', '#b7aab0', '#695c78', '#483b55', '#ddd2ca'),
  JA: m('#84b998', '#c6deb8', '#4a8c76', '#2b5f59', '#f4f6dc'),
  JD: m('#6a9f88', '#a3c8a8', '#3b7364', '#254e4c', '#dfeacb'),
  PL: m('#a05c86', '#d59bb6', '#6c335c', '#3e1c3b', '#f6dde2'),
  PD: m('#76405f', '#a56d8b', '#4d2645', '#321631', '#e2c0cd'),
  WH: m('#a65c86', '#dba0ba', '#6f345c', '#431f40', '#f8e0e4'),
  LQ: m('#a8465f', '#e0908a', '#6e2a4c', '#431737', '#f3cf7e'),
  TH: m('#f0e4c6', '#fffbea', '#b39f8d', '#776568', '#ffffff'),
  AM: m('#f4ae46', '#fcd98d', '#d07a2e', '#8f4a2e', '#fff4d0', '#5c2d24'),
  DRY: '#8a5f7c'
};

// ---------- engraving. ticks: short lines, each a list of points, drawn in one path
const ticks = (L, w, c, op = 1) => {
  const d = L.map(P => 'M' + P.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L')).join('');
  return d ? `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" opacity="${op}"/>` : '';
};
const size = A => {
  let l = 0;
  for (let i = 0; i < 40; i++) l += far(A.at(i / 40, 0), A.at((i + 1) / 40, 0));
  return l;
};
const etch = {
  // round a strand: lines that go over it, from its dark edge, longer where it turns away from the light
  vine(A, f, M) {
    const l = size(A),
      n = Math.round(l / 8.6),
      L = [];
    if (l < 34) return '';
    for (let i = 1; i < n; i++) {
      const t = i / n,
        s = f(t),
        k = s > 0 ? 1 : -1,
        w = far(A.at(t, -1), A.at(t, 1)),
        reach = (0.5 + 0.75 * Math.abs(s)) * (i % 2 ? 1 : 0.66),
        lean = Math.min(0.03, 5 / l);
      if (w < 7) continue;
      L.push([0, 0.35, 0.7, 1].map(q => A.at(clamp(t + lean * Math.sin(q * PI * 0.5)), k * (1.02 - reach * q))));
    }
    return ticks(L, 1.05, M.t, 0.62);
  },
  // between the veins of a leaf: on its dark half whole lines, on its light one lines that start from the rib and fade
  leaf(vein, s, T, gap, M) {
    const dark = [],
      light = [];
    for (const t of T)
      for (let i = 1; i < 3; i++) {
        const a = t + (gap * i) / 3.4,
          q = vein(a, -s, 0.97),
          z = vein(a, s, 0.97);
        dark.push(q.slice(i % 2 ? 0 : 1, i % 2 ? 9 : 7));
        light.push(z.slice(0, i % 2 ? 4 : 3));
      }
    return ticks(dark, 1, M.t, 0.55) + ticks(light, 0.9, M.t, 0.36);
  },
  // across an edge that rolls over
  turn(O, Q, M) {
    const L = [],
      at = (a, b, z) => [mix(a[0], b[0], z), mix(a[1], b[1], z)];
    for (let i = 1; i < O.length - 1; i++) {
      const a = at(O[i], O[i + 1], 0.5),
        b = at(Q[i], Q[i + 1], 0.5);
      if (far(a, b) > 5) L.push([at(b, a, 0.02), at(b, a, i % 2 ? 0.5 : 0.74)]);
    }
    return ticks(L, 1, M.t, 0.6);
  }
};

// ---------- a piece: the washes, their dark edge where the water dried, hatching in the shadows, the contour in ink
let nb = 0;
const J = a => (Array.isArray(a) ? a : a ? [a] : []);
const axis = P => {
  // the angle of its long axis: the hatching goes across it
  let x = 0,
    y = 0,
    a = 0,
    b = 0,
    c = 0;
  for (const p of P) {
    x += p[0] / P.length;
    y += p[1] / P.length;
  }
  for (const p of P) {
    a += (p[0] - x) ** 2;
    b += (p[1] - y) ** 2;
    c += (p[0] - x) * (p[1] - y);
  }
  return Math.round((((Math.atan2(2 * c, a - b) / 2) * 180) / PI + 180) / 15) % 12;
};
const piece = (L, M, o = {}) => {
  const O = L.P ? L : outline(L),
    d = path(O.P),
    id = 'ua' + ++nb,
    shape = s => (typeof s === 'string' ? s : flat(s)),
    all = (k, c, op) =>
      J(o[k])
        .map(s => F(shape(s), c, op))
        .join('');
  const h = axis(O.P),
    hatch = (k, u) =>
      J(o[k])
        .map(s => F(shape(s), `url(#ua${u})`))
        .join(''),
    w = o.w === undefined ? 5.4 : o.w;
  return (
    `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">` +
    F(d, M.c) +
    (o.under || '') +
    all('lit', M.cj) +
    all('shade', M.co, 0.8) +
    all('deep', M.cn, 0.8) +
    all('bright', M.cl) +
    `<path d="${d}" fill="none" stroke="${M.co}" stroke-width="7" opacity=".4"/>` +
    (o.over || '') +
    hatch('shade', 'H' + ((h + 7) % 12)) +
    hatch('deep', 'H' + ((h + 5) % 12)) +
    J(o.lines)
      .map(([l, q, c]) => F(stroke(l, (q || 4) * 0.8, { a: 0.3, b: 0.1 }), c || M.t))
      .join('') +
    (o.moon === 0 ? '' : F(rim(O, (o.moon || 7) * 0.8), M.cl, 0.95)) +
    (o.top || '') +
    '</g>' +
    (w === 0 ? '' : F(ink(O, w * 0.66, 0.42), M.t))
  );
};
const lashes = U.pens(MAT, piece, etch).lashes;

// ---------- what is done to a whole piece. Each is a filter: the blooms of the wash over the drawing, where it was wetter;
// then, under it, the paper left around (soft corners, as scissors make) and the gold outside. fine: less paper, for hairs and stalks
const blur = (n, s, a, b) =>
  `<feGaussianBlur in="A" stdDeviation="${s}" result="B${n}"/><feComponentTransfer in="B${n}" result="E${n}">` +
  `<feFuncA type="linear" slope="${a}" intercept="${b}"/></feComponentTransfer>`;
const paint = (id, edge) =>
  `<filter id="${id}" x="-12%" y="-12%" width="124%" height="124%" primitiveUnits="userSpaceOnUse" ` +
  `color-interpolation-filters="sRGB">${edge}</filter>`;
const wash =
  `<feTurbulence type="fractalNoise" baseFrequency=".011 .014" numOctaves="2" seed="11" result="n"/>` +
  `<feColorMatrix in="n" values="0 0 0 0 1  0 0 0 0 .97  0 0 0 0 .86  .85 0 0 0 -.44" result="n1"/>` +
  `<feColorMatrix in="n" values="0 0 0 0 .36  0 0 0 0 .2  0 0 0 0 .28  0 -1.1 0 0 .46" result="n2"/>` +
  `<feMerge result="over"><feMergeNode in="n1"/><feMergeNode in="n2"/></feMerge>` +
  `<feComposite in="over" in2="SourceAlpha" operator="in" result="tint"/>`;
const alpha =
    '<feComponentTransfer in="SourceAlpha" result="A"><feFuncA type="linear" slope="3" intercept="-1.6"/></feComponentTransfer>',
  flood = (c, e, r) => `<feFlood flood-color="${c}"/><feComposite in2="${e}" operator="in" result="${r}"/>`;
const all = (...n) => `<feMerge>${n.map(k => `<feMergeNode in="${k}"/>`).join('')}</feMerge>`;
const HATCH = [...Array(12)]
  .map(
    (_, i) =>
      `<pattern id="uaH${i}" width="5.4" height="5.4" patternUnits="userSpaceOnUse" patternTransform="rotate(${i * 15})">` +
      `<path d="M0 2.7H5.4" stroke="${INK}" stroke-width=".95" opacity=".42"/></pattern>`
  )
  .join('');
const DEFS =
  HATCH +
  [
    [
      'uaCut',
      wash +
        alpha +
        blur(1, 3.4, 24, -3.2) +
        blur(2, 3.4, 24, -1.1) +
        flood(GOLD, 'E2', 'gold') +
        flood(PAPER, 'E1', 'paper') +
        all('gold', 'paper', 'SourceGraphic', 'tint')
    ],
    ['uaFine', wash + alpha + blur(1, 1.7, 16, -2.6) + flood(PAPER, 'E1', 'paper') + all('paper', 'SourceGraphic', 'tint')],
    ['uaFlat', wash + all('SourceGraphic', 'tint')]
  ]
    .map(([n, e]) => paint(n, e))
    .join('');
const by = f => svg => `<g filter="url(#${f})">${svg}</g>`;
module.exports = {
  ...U,
  ...U.pens(MAT, piece, etch),
  lashes: (L, M, o = {}) => lashes(L, M, { ...o, w: (o.w || 4) * 0.7 }),
  PAPER,
  GOLD,
  defs: () => DEFS,
  cut: by('uaCut'),
  fine: by('uaFine'),
  flatPaper: by('uaFlat'),
  art: 1
};
