// What the drawings of Arnaud share: his materials by night, and the pens for what he wears: locks of hair, lace, slashed leather, buttons.
// They stand on kage-kit.js (pieces in flat tones, ink of changing width, the two lights, limbs), utsubo-kit.js (a strand that takes its
// light by the way it turns) and hyoga-kit.js (the box of a piece).
// The parts (arnaud-body.js, -legs.js, -arms.js, -head.js, -cape.js, -sword.js) take their pens as an argument: arnaud-art-kit.js makes
// pens with the same names, so the etching has the same outlines. For it a piece may say its `flow`: how the lines of a burin run over it
// (degrees, or rings() round a limb); the film look does not use it.
const K = require('./kage-kit.js'),
  U = require('./utsubo-kit.js'),
  H = require('./hyoga-kit.js'),
  { put } = H;
const { INK, MOON, WARM, NIGHT, F, clamp, mix, far, line, ribbon, piece } = K,
  PI = Math.PI;

const m = (c, cj, co, cn, cl = MOON, fr = WARM, t = INK) => ({ c, cj, co, cn, cl, fr, t });
const M = {
  OX: m('#6c2235', '#99424c', '#431531', '#280b23', '#eec0cc'), // oxblood leather of the doublet
  OF: m('#541a32', '#783045', '#34112c', '#20091e', '#bf9abf'), // the same on the far side
  LA: m('#d2c8d8', '#fdf6ea', '#a094bd', '#6c6193', '#ffffff'), // cream linen and lace
  SL: m('#485b80', '#7189ae', '#2f3c63', '#1e2547', '#cfdcff'), // slate cloth of the breeches
  SF: m('#3b4a70', '#566b94', '#273155', '#191f3e', '#a6b4e4'),
  BT: m('#302b4b', '#605b86', '#1e1a36', '#120e26', '#ccd2ff'), // black leather
  BF: m('#28233f', '#4a4570', '#19152e', '#100c22', '#a2a8d8'),
  TA: m('#80544f', '#bb8871', '#553647', '#371f36', '#f6d3c2'), // the inside of the boot tops
  TF: m('#69454f', '#93685f', '#472d44', '#301b34', '#c9adc6'),
  BL: m('#8f5f4c', '#c99769', '#5a3846', '#3a213b', '#ffe3c4'), // tan leather: the baldric, the belt
  GL: m('#a07b70', '#dab99b', '#6c4e63', '#46304c', '#fff1de'), // the glove
  CB: m('#242d6d', '#3d4f9f', '#181c4d', '#101138', '#b4c4ff'), // the cape outside: midnight blue
  CR: m('#bd6b80', '#e8a3a5', '#833f66', '#54264a', '#ffe3e2'), // the cape inside: old rose
  FE: m('#57475f', '#8b7488', '#382c4b', '#231a35', '#dcd4f4'), // felt of the hat
  FU: m('#3a2e4c', '#5c4b66', '#271e3b', '#18112a', '#a99fcb'), // under its brim
  PL: m('#cfcae4', '#ffffff', '#9690c2', '#666096', '#ffffff'), // the ostrich plume
  SK: m('#c79c9f', '#f3dbd2', '#87618a', '#583c6c', '#fff4ee', '#ffb07a', '#3a2047'), // skin, fifty years of weather
  HA: m('#48405f', '#77719a', '#2e2747', '#1d1735', '#c9ccf0'), // his hair, dark
  HG: m('#8d8ab2', '#d6d8f2', '#595580', '#38335c', '#ffffff'), // its grey
  ST: NIGHT.ST,
  IR: NIGHT.IR,
  GO: NIGHT.GO,
  SIL: m('#8f8cb4', '#e6e6fb', '#565284', '#343059', '#ffffff') // worn silver braid
};

// where a piece is: the box of its outlines. A dot() is two arcs from its left: told here by two corners of its square
const box = svg =>
  H.box(svg.replace(/M(-?[\d.]+) (-?[\d.]+)a([\d.]+) [^MZ]*Z/g, (_, x, y, r) => `M${x} ${+y - r}L${+x + 2 * r} ${+y + +r}Z`));

// ---------- lines round a limb, for the burin: f: limb(); from u0 to u1
const rings =
  (f, u0, u1, bulge = 10, tilt = 0) =>
  step => {
    const L = [];
    for (let u = u0; u <= u1; u += step) L.push(f.ring(u, 1, bulge, tilt).map(p => [p[0], p[1]]));
    return L;
  };
// across a strip laid along a middle line (along() of utsubo-kit.js)
const across = (A, long) => step => {
  const n = Math.max(3, Math.round(long / step));
  return [...Array(n + 1)].map((_, i) => [-1.05, -0.5, 0, 0.5, 1.05].map(k => A.at(clamp(i / n + 0.03 * (1 - k * k)), k)));
};

// ---------- a line that ends in rounded lace. long: how far a scallop goes out, gap: how wide; torn: [[from, to, depth]...] where it is
// torn away. -> { pts: points of an outline, holes: the pattern (a path) , rim: the thread along it }
const scallops = (L, o = {}) => {
  const { long = 14, gap = 22, torn = [], side = 1 } = o,
    Q = line(L, 14),
    s = [0];
  for (let i = 1; i < Q.length; i++) s.push(s[i - 1] + far(Q[i - 1], Q[i]));
  const all = s[s.length - 1],
    n = Math.max(2, Math.round(all / gap)),
    at = d => {
      let i = 1;
      while (i < Q.length - 1 && s[i] < d) i++;
      const t = clamp((d - s[i - 1]) / (s[i] - s[i - 1] || 1));
      return [mix(Q[i - 1][0], Q[i][0], t), mix(Q[i - 1][1], Q[i][1], t)];
    };
  const pts = [];
  let holes = '';
  for (let i = 0; i < n; i++) {
    const a = at((all * i) / n),
      b = at((all * (i + 1)) / n),
      l = far(a, b) || 1,
      x = (b[0] - a[0]) / l,
      y = (b[1] - a[1]) / l,
      p = (t, z) => [a[0] + x * l * t - y * z * side, a[1] + y * l * t + x * z * side],
      cut = torn.find(q => i / n >= q[0] && i / n < q[1]);
    if (cut) {
      pts.push([...a, 1], [...p(0.25, -cut[2] * (0.5 + 0.4 * (i % 2))), 1], [...p(0.5, -cut[2] * 0.3), 1], [...p(0.7, -cut[2]), 1]);
      continue;
    }
    pts.push([...a, 1], p(0.12, long * 0.62), p(0.5, long), p(0.88, long * 0.62));
    holes += U.dot(...p(0.5, long * 0.34), Math.min(long, l) * 0.15);
    for (const [t, z] of [
      [0.24, 0.3],
      [0.76, 0.3],
      [0.5, 0.74]
    ])
      holes += U.dot(...p(t, long * z), Math.min(long, l) * 0.075);
    // the row behind: a stitched arch
    holes += ribbon(line([p(0.05, -long * 0.2), p(0.5, -long * 0.62), p(0.95, -long * 0.2)], 5).map(q => [q[0], q[1], long * 0.05]));
    holes += U.dot(...p(0, -long * 0.72), Math.min(long, l) * 0.1);
  }
  pts.push([...at(all), 1]);
  return { pts, holes };
};

// the pens made with one way of drawing a piece
const pens = (M, piece, etch = {}) => {
  const { vine } = U.pens(M, piece, etch);
  // a slash in the leather: the shirt puffs out of it. a, b: its ends; w: half its width
  const slash = (a, b, w, far_ = 0, o = {}) => {
    const l = far(a, b),
      x = (b[0] - a[0]) / l,
      y = (b[1] - a[1]) / l,
      q = (t, k) => [a[0] + x * l * t - y * w * k, a[1] + y * l * t + x * w * k],
      S = far_ ? { ...M.LA, c: M.LA.co, cj: M.LA.c, co: M.LA.cn } : M.LA;
    return piece([[...q(0, 0), 1], q(0.2, -0.86), q(0.55, -1), q(0.84, -0.6), [...q(1, 0), 1], q(0.8, 0.7), q(0.5, 1), q(0.18, 0.8)], S, {
      lit: [[[...q(0.1, 0.5), 1], q(0.3, 0.5), q(0.7, 0.7), [...q(0.9, 0.4), 1], q(0.6, 1.2), q(0.3, 1.2)]],
      shade: [[[...q(-0.05, -1.2), 1], [...q(1.05, -1.2), 1], [...q(1, -0.1), 1], q(0.6, -0.35), [...q(0, -0.1), 1]]],
      lines: [
        [[q(0.24, 0.3), q(0.4, -0.2), q(0.46, -0.7)], 1.8, S.cn],
        [[q(0.6, 0.5), q(0.68, 0), q(0.7, -0.6)], 1.8, S.cn]
      ],
      moon: 0,
      warm: 0,
      w: o.w || 4,
      flow: (Math.atan2(y, x) * 180) / PI + 90
    });
  };
  const button = (x, y, r = 4.4, G = M.GO) => K.rivet(x, y, r, G);
  // a line of braid: thread on leather
  const braid = (L, w, c, op = 1) =>
    F(ribbon(line(L, 8).map(p => [p[0], p[1], w / 2 + 0.9])), INK, 0.55) + F(ribbon(line(L, 8).map(p => [p[0], p[1], w / 2])), c, op);
  return { M, piece, vine, slash, button, braid };
};
module.exports = { ...K, ...U, K, U, M, box, put, rings, across, scallops, pens, ...pens(M, piece), art: 0 };
