// The pens of Arnaud's own art: an etching of the seventeenth century. Paper, one black ink, tones made only of lines that follow the
// volumes (closer and thicker, then crossed, then nearly black), and one wash of rose for the lining of the cape.
// Same names as arnaud-kit.js, so the same files draw the same outlines. A piece says its `flow` (how the lines run over it) and its
// matter says how dark it is: four levels, for its body, its lights, its shadows and its deep shadows.
//   level 0: bare paper; 1: thin lines; 2: thick lines; 3: thick lines crossed; 4: crossed and nearly black; 5: ink
const K = require('./arnaud-kit.js');
const { I, F, mix, rnd, path, flat, line, outline, stroke, ink, rim } = K,
  PI = Math.PI,
  INK = '#1d1416',
  SOFT = '#6a5750', // a line of ink seen among others: grey-brown
  PAPER = '#efe4ca',
  WHITE = '#fbf5e2',
  ROSE = '#e2a199',
  ROSELIT = '#f0c9b8',
  STEP = 8.6;

const m = (tones, o = {}) => ({ c: PAPER, base: PAPER, cj: WHITE, co: SOFT, cn: INK, cl: WHITE, fr: PAPER, t: INK, tones, ...o });
const M = {
  OX: m([3, 1, 4, 5]),
  OF: m([3, 2, 4, 5]),
  LA: m([0, 0, 1, 2]),
  SL: m([1, 0, 2, 3]),
  SF: m([1, 1, 3, 4]),
  BT: m([4, 1, 5, 5]),
  BF: m([4, 2, 5, 5]),
  TA: m([1, 0, 2, 3]),
  TF: m([2, 1, 3, 4]),
  BL: m([1, 0, 2, 3]),
  GL: m([0, 0, 1, 2]),
  CB: m([3, 2, 4, 5]),
  CR: m([0, 0, 1, 2], { c: ROSE, base: ROSE, cj: ROSELIT, co: '#a8605f' }),
  FE: m([3, 1, 4, 5]),
  FU: m([4, 3, 4, 5]),
  PL: m([0, 0, 1, 2]),
  SK: m([0, 0, 1, 2], { co: 'url(#arnaudH)' }),
  HA: m([3, 1, 4, 5]),
  HG: m([0, 0, 1, 2]),
  ST: m([0, 0, 2, 3]),
  IR: m([1, 0, 3, 4]),
  GO: m([0, 0, 2, 3]),
  SIL: m([0, 0, 1, 2])
};

// ---------- the lines of the burin over a box: straight ones, a little bowed, at an angle; or what the piece says of its own
const straight = (B, deg, step, r) => {
  const a = (deg * PI) / 180,
    cx = (B[0] + B[2]) / 2,
    cy = (B[1] + B[3]) / 2,
    R = Math.hypot(B[2] - B[0], B[3] - B[1]) / 2 + 6,
    bow = Math.min(9, R * 0.07),
    L = [];
  for (let d = -R - bow; d < R + bow; d += step) {
    const e = d + (r() - 0.5) * 1.3;
    L.push(
      [-1, -0.5, 0, 0.5, 1].map(t => {
        const u = t * R,
          v = e + bow * (1 - t * t) - bow / 2;
        return [cx + Math.cos(a) * u - Math.sin(a) * v, cy + Math.sin(a) * u + Math.cos(a) * v];
      })
    );
  }
  return L;
};
const n1 = v => v.toFixed(1);
const strokes = (L, w, op = 1) => {
  const d = L.map(P => 'M' + (P.length > 6 ? P : line(P, 3)).map(q => n1(q[0]) + ' ' + n1(q[1])).join('L')).join('');
  return d ? `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}"${op < 1 ? ` opacity="${op}"` : ''}/>` : '';
};
let nb = 0,
  strand = null; // the strand being drawn: its lines run along it, and are never crossed
const J = a => (Array.isArray(a) ? a : a ? [a] : []);
const clipped = (d, svg) => {
  const id = 'arnart' + ++nb;
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${svg}</g>`;
};
const boxOf = P =>
  P.reduce((b, p) => [Math.min(b[0], p[0]), Math.min(b[1], p[1]), Math.max(b[2], p[0]), Math.max(b[3], p[1])], [1e9, 1e9, -1e9, -1e9]);

const piece = (L, C, o = {}) => {
  const O = L.P ? L : outline(L),
    d = path(O.P),
    B = boxOf(O.P),
    r = rnd(O.P.length + Math.round(B[0])),
    small = Math.min(B[2] - B[0], B[3] - B[1]) < 46, // a small thing takes finer lines
    step = small ? 6 : STEP,
    k = small ? 0.72 : 1,
    fl = strand ? strand(step * 0.72) : o.flow === undefined ? 52 : o.flow,
    own = typeof fl === 'function';
  let first = own ? fl(step) : straight(B, fl, step, r);
  // the second set crosses the first: at some 50 degrees from it, as they turned the plate
  let dir = own ? 0 : fl;
  if (own && first.length) {
    const g = first[first.length >> 1],
      a = g[0],
      b = g[g.length - 1];
    dir = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / PI;
  }
  const second = strand ? [] : straight(B, dir + 52, step * 1.06, r),
    T = C.tones || [0, 0, 1, 2],
    // a matter given a darker body than its own is one step lower
    low = C.base && C.c !== C.base ? 1 : 0;
  const level = v =>
    [
      () => '',
      () => strokes(first, 1.7 * k),
      () => strokes(first, 3.3 * k),
      () => strokes(first, 3.3 * k) + strokes(second, 2 * k),
      () => strokes(first, 4.9 * k) + strokes(second, 3.7 * k),
      () => `<path d="${d}" fill="${INK}"/>`
    ][Math.max(0, Math.min(5, v))]();
  const shape = s => (typeof s === 'string' ? s : flat(s)),
    ground = C.base && C.base !== PAPER ? C.base : PAPER,
    tone = (key, v, c) =>
      J(o[key])
        .map(s => clipped(shape(s), `<path d="${d}" fill="${c}"/>` + level(v)))
        .join('');
  const folds = J(o.folds),
    w = o.w === undefined ? 5.4 : o.w;
  return (
    clipped(
      d,
      F(d, ground) +
        level(T[0] + low) +
        (o.under || '') +
        tone('lit', T[1] + low, C.cj) +
        tone('shade', T[2] + low, ground) +
        folds.map(f => clipped(I.langue(f[0], f[1], f[2]), `<path d="${d}" fill="${ground}"/>` + level(T[2] + low))).join('') +
        tone('deep', T[3] + low, ground) +
        tone('bright', 0, WHITE) +
        (o.over || '') +
        folds
          .filter(f => !(f[2] || {}).mute)
          .map(f => F(stroke(f[0], (f[2] || {}).t || 4.6, { a: 0.2, b: 0.03 }), INK))
          .join('') +
        J(o.lines)
          .map(([l, q, c]) => F(stroke(l, q || 4, { a: 0.3, b: 0.1 }), c && c[0] === '#' ? c : INK))
          .join('') +
        // the edge that takes the light is left bare: it parts the dark things from the night
        (o.moon === 0 ? '' : F(rim(O, (o.moon || 7) * (T[0] > 1 ? 1.05 : 0.8)), WHITE)) +
        (o.top || '')
    ) + (w === 0 ? '' : F(ink(O, w * 0.98, 0.42), INK))
  );
};
const pens = K.pens(M, piece),
  // a lock of hair, a barb of the plume: long lines from its root to its end
  vine = (P, C, o) => {
    const A = K.along(P),
      w = Math.max(...P.map(q => q[2])) * 2;
    strand = step => () => {
      const n = Math.max(2, Math.round(w / step));
      return [...Array(n)].map((_, i) => A.side(0, 0.97, mix(-0.8, 0.8, (i + 0.5) / n)));
    };
    const svg = pens.vine(P, C, o);
    strand = null;
    return svg;
  };
const DEFS =
  `<pattern id="arnaudH" width="5.2" height="5.2" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">` +
  `<path d="M0 2.6H5.2" stroke="${INK}" stroke-width="1.3"/></pattern>`;
module.exports = { ...K, ...pens, vine, M, piece, INK, PAPER, defs: () => DEFS, art: 1 };
