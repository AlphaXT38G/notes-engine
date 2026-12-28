// What the drawings of Hyōga share: his materials by night, and the pens for what covers him: feathers in rows, tufts at an edge,
// straw, frost. They stand on kage-kit.js (pieces in flat tones, ink of changing width, the two lights, limbs).
const K = require('./kage-kit.js');
const { INK, MOON, WARM, F, mix, clamp, rnd, far, path, flat, line, ribbon, stroke, ink, along } = K;
const { rope } = require('./goriki-kit.js');

const m = (c, cj, co, cn, cl = MOON, fr = WARM, t = INK) => ({ c, cj, co, cn, cl, fr, t });
const M = {
  COAT: m('#2d376a', '#4a62a6', '#1d2350', '#131535', '#c6d2ff'), // the slate black of his back; cj: its cold sheen
  COATF: m('#252c58', '#3b4c86', '#191d44', '#10112d', '#9fb0e8'), // the same on the far side
  IVORY: m('#d3ccd8', '#f9f4ec', '#a39cc2', '#6c6798', '#ffffff'), // belly
  UNDER: m('#aaa5c8', '#d9d6ea', '#7a76a6', '#4d4a7c', '#f0f2ff'), // the inside of the far flipper, in the shade of his body
  COPPER: m('#d49a7a', '#f3cdae', '#a0656a', '#673c58', '#ffe9d6'), // the patch of his neck
  STRAW: m('#a69279', '#e6d5a6', '#76627c', '#4a3a5c', '#eef2ff'),
  FROST: m('#b4d0f0', '#f1faff', '#7b9bcd', '#4f6aa4', '#ffffff'),
  ROPE: m('#a8917c', '#ead9b4', '#66506a', '#40304f', '#eef2ff'),
  SCALE: m('#666c98', '#a7afd9', '#3f436f', '#25264a', '#dfe5ff'), // the skin of his feet
  HORN: m('#2f2b4e', '#6d6c9c', '#1e1a38', '#110f26', '#d5dbff'), // claws and bill
  IRON: m('#4d527e', '#94a0d2', '#2c2e56', '#1a1a3a', '#eef2ff'),
  WOOD: m('#2f2744', '#5d4f78', '#1c1630', '#100c20', '#bdc3f2'), // black wood of the pole
  ICE: m('#86cdee', '#d9f6ff', '#4a93c8', '#2c5f9e', '#ffffff', '#bff3ff') // clear ice
};

// ---------- lines told by where they are at a height: the sides of the body, the edge of his coat
const lookup = L => {
  const Q = line(L, 12);
  return y => {
    if (y <= Q[0][1]) return Q[0][0];
    for (let i = 1; i < Q.length; i++) if (y <= Q[i][1]) return mix(Q[i - 1][0], Q[i][0], (y - Q[i - 1][1]) / (Q[i][1] - Q[i - 1][1] || 1));
    return Q[Q.length - 1][0];
  };
};

// ---------- a line that ends in feathers. long: how far they go out, gap: how wide one is, lean: how much they lie along the line.
// It gives points of an outline (their flags as in kage-kit.js), open: without ink
const tufts = (L, o = {}) => {
  const { long = 30, gap = 30, lean = 0.25, seed = 1, wild = 0.5, open = 0 } = o,
    Q = line(L, 14),
    r = rnd(seed),
    out = [],
    e = f => f | open;
  const s = [0];
  for (let i = 1; i < Q.length; i++) s.push(s[i - 1] + far(Q[i - 1], Q[i]));
  const at = d => {
    let i = 1;
    while (i < Q.length - 1 && s[i] < d) i++;
    const t = clamp((d - s[i - 1]) / (s[i] - s[i - 1] || 1));
    return [mix(Q[i - 1][0], Q[i][0], t), mix(Q[i - 1][1], Q[i][1], t)];
  };
  let d = 0;
  const end = s[s.length - 1];
  while (d < end - gap * 0.4) {
    const g = Math.min(end - d, gap * (1 - wild / 2 + r() * wild)),
      a = at(d),
      b = at(d + g),
      l = far(a, b) || 1,
      x = (b[0] - a[0]) / l,
      y = (b[1] - a[1]) / l,
      h = long * (1 - wild / 2 + r() * wild) * (o.grow ? o.grow(d / end) : 1);
    const p = (t, z) => [a[0] + x * l * t - y * h * z, a[1] + y * l * t + x * h * z];
    out.push([...a, e(1)], [...p(0.1 + lean * 0.4, 0.52), e(0)], [...p(0.5 + lean, 1), e(1)], [...p(0.86 + lean * 0.5, 0.5), e(0)]);
    d += g;
  }
  out.push([...at(end), e(1)]);
  return out;
};

// ---------- feathers in ordered rows, each over the one below. f(u, v): u down the rows, v across, 0 to 1. tone(v, u): which colour of
// `pal`. arc: how thick the shadow under a feather's end is (a number, or (v, u) => ...), sheen: the thin cold light on it; first: the
// number of the first row, for two pieces whose feathers must meet
const plumes = (f, o) => {
  const { u0, u1, rows, cols, tone, pal, size = 0.6, long = 2, arc = 4, sheen = 2.4, seed = 1, wild = 0.3 } = o,
    du = (u1 - u0) / rows,
    num = (k, v, u) => (typeof k === 'function' ? k(v, u) : k);
  let h = '';
  for (let i = rows; i >= 0; i--) {
    const by = {},
      r = rnd(seed * 37 + i + (o.first || 0)),
      u = u0 + i * du,
      l = du * long,
      w = size / cols;
    let dark = '',
      light = '',
      quill = '';
    for (let j = -1; j <= cols; j++) {
      const v = (j + 0.5 + Math.abs((i + (o.first || 0)) % 2) * 0.5) / cols;
      if (v < -0.1 || v > 1.1) continue;
      const s = (r() - 0.5) * wild,
        k = 1 + (r() - 0.5) * wild * 0.6,
        q = (a, b) => f(u + a * l * k, v + b * w),
        z = clamp(v),
        t = tone(z, i / rows),
        a = num(arc, z, i / rows),
        c = num(sheen, z, i / rows);
      by[t] =
        (by[t] || '') +
        flat([[...q(-0.5, -1), 1], q(-0.1, -1.03), q(0.28, -0.72), q(0.5, s), q(0.28, 0.72), q(-0.1, 1.03), [...q(-0.5, 1), 1]]);
      if (a > 0.2)
        dark += ribbon(
          line(
            [
              [...q(-0.12, -1.03), a * 0.08],
              [...q(0.28, -0.72), a * 0.4],
              [...q(0.5, s), a * 0.62],
              [...q(0.28, 0.72), a * 0.5],
              [...q(-0.12, 1.03), a * 0.1]
            ],
            5
          )
        );
      if (c > 0.2)
        light += ribbon(
          line(
            [
              [...q(-0.1, -0.76), 0.1],
              [...q(0.18, -0.62), c * 0.5],
              [...q(0.36, -0.2 + s * 0.5), c * 0.42],
              [...q(0.38, 0.2 + s * 0.5), 0.1]
            ],
            5
          )
        );
      if (o.quill) quill += stroke([q(-0.4, s * 0.4), q(0.36, s * 0.8)], o.quill, { a: 0.3, b: 0.1 });
    }
    for (const t in by) h += F(by[t], pal[t]);
    h += F(quill, o.ink || INK, 0.7) + F(light, o.cold || M.COAT.cl, o.op || 0.8) + F(dark, o.ink || INK);
  }
  return h;
};
// the few feathers that say the rest is feathers too: short curved strokes, along rows
const ticks = (f, L, w = 3) =>
  L.map(([u, v, k = 1]) =>
    ribbon(
      line(
        [
          [...f(u, v - 0.02 * k), 0.2],
          [...f(u + 9 * k, v - 0.011 * k), w * 0.5],
          [...f(u + 12 * k, v), w * 0.6],
          [...f(u + 9 * k, v + 0.011 * k), w * 0.4],
          [...f(u, v + 0.02 * k), 0.2]
        ],
        4
      )
    )
  ).join('');

// ---------- straw: one bundle of stalks along a line, its end in split points. dark: 0 to 2; root: how much of it is in the shade of the
// layer above; frost: how much of its end is white
const stalks = (P, w, o = {}) => {
  const S = M.STRAW,
    r = rnd(o.seed || 1),
    [c, cj, co] = [
      [S.c, S.cj, S.co],
      [S.co, S.c, S.cn],
      [S.cn, S.co, '#271d3a']
    ][o.dark || 0],
    n = P.length - 1;
  const A = along(P.map((p, i) => [p[0], p[1], (w / 2) * [0.66, 1, 1, 0.8, 0.46][Math.round((i / n) * 4)]])),
    j = () => (r() - 0.5) * 0.08;
  const out = (t, k) => {
    const q = A.at(1, k),
      b = A.at(0.93, k),
      d = (t - 1 + j()) / 0.07;
    return [q[0] + (q[0] - b[0]) * d, q[1] + (q[1] - b[1]) * d];
  };
  const end = [
    [1.02, -0.9],
    [0.93, -0.5],
    [1.09, -0.1],
    [0.95, 0.24],
    [1.04, 0.62],
    [0.96, 1]
  ].map(e => out(...e));
  const pts = [...A.side(0, 1, -1), ...end, ...A.side(0, 1, 1).reverse()],
    O = { P: pts, open: pts.map((_, i) => i === pts.length - 1) };
  let h =
    F(path(pts), c) +
    F(
      A.strip(0, 0.98, -0.95, t => -0.2 + 0.2 * Math.sin(t * 5 + w)),
      cj
    ) +
    F(
      A.strip(0, 1, t => 0.4 + 0.14 * Math.sin(t * 6 + w), 0.98),
      co
    );
  if (o.root)
    h += F(
      path([
        ...A.side(0, o.root, -1),
        A.at(o.root + 0.1, -0.3),
        A.at(o.root - 0.03, 0.1),
        A.at(o.root + 0.08, 0.5),
        ...A.side(0, o.root, 1).reverse()
      ]),
      co
    );
  h += F(A.thin(0.3, 0.02, 0.92, 1.8), o.dark ? INK : S.cn) + F(A.thin(-0.24, 0.3, 0.97, 1.4), S.co);
  if (o.frost) {
    const a = 1 - o.frost,
      z = [
        [a + 0.05, -1],
        [a - 0.06, -0.5],
        [a + 0.08, -0.1],
        [a - 0.03, 0.3],
        [a + 0.06, 1]
      ].map(([t, k]) => A.at(t + j() * 0.5, k));
    h +=
      F(path([...z, ...A.side(a + 0.08, 1, 1), ...[...end].reverse(), ...A.side(a, 1, -1).reverse()]), o.dark ? M.FROST.co : M.FROST.c) +
      F(A.strip(a + 0.08, 0.98, -0.9, -0.1), o.dark ? M.FROST.c : M.FROST.cj);
  }
  return h + F(ink(O, o.w || 3.8, 0.6), INK);
};
// a layer of straw. f(t, s): t along its row, s from its roots (0) to its ends (1). n bundles, those of behind first; dark: how often one
// is in the shade (a number, or t => ...); pen: what draws one bundle
const thatch = (f, o) => {
  const r = rnd(o.seed || 1),
    N = o.n,
    shade = t => (typeof o.dark === 'function' ? o.dark(t) : o.dark === undefined ? 0.22 : o.dark);
  let back = '',
    front = '';
  const one = (t, dark) => {
    const s1 = 1 - r() * (o.rag || 0.16),
      lean = (r() - 0.5) * (o.wild || 0.06),
      P = [0, 0.3, 0.62, 1].map(s => f(t + lean * s * s, s * s1));
    return (o.pen || stalks)(P, o.w * (0.75 + r() * 0.5), {
      dark,
      root: o.root && o.root * (0.85 + r() * 0.3),
      frost: r() < (o.white === undefined ? 0.75 : o.white) ? 0.12 + r() * 0.16 : 0,
      seed: 1 + Math.floor(r() * 9999),
      w: o.ink
    });
  };
  for (let i = 0; i < N; i++) back += one((i + 0.5) / N, 1 + (r() < 0.4));
  for (const i of [...Array(N)].map((_, i) => i).sort((a, b) => Math.sin(a * 7.3) - Math.sin(b * 7.3))) {
    const t = (i + 0.2 + r() * 0.6) / N;
    front += one(t, r() < shade(t) ? 1 : 0);
  }
  return back + front;
};

// ---------- where a piece is: the box of its outlines (what is clipped inside an outline does not count)
const box = (svg, g = 7) => {
  let depth = 0,
    clip = 0,
    a = 1e9,
    b = 1e9,
    c = -1e9,
    d = -1e9;
  const put = (x, y) => {
    a = Math.min(a, x);
    b = Math.min(b, y);
    c = Math.max(c, x);
    d = Math.max(d, y);
  };
  for (const [t] of svg.matchAll(/<\/?[a-z][^>]*>/gi)) {
    const v = k => +(t.match(new RegExp(` ${k}="([^"]*)"`)) || [0, 0])[1];
    if (/^<g/.test(t)) {
      depth++;
      if (!clip && /clip-path/.test(t)) clip = depth;
      continue;
    }
    if (t === '</g>') {
      if (clip === depth) clip = 0;
      depth--;
      continue;
    }
    if (clip) continue;
    if (/^<path/.test(t)) {
      const q = t.match(/ d="([^"]*)"/)[1].match(/-?[\d.]+/g) || [];
      for (let i = 0; i + 1 < q.length; i += 2) put(+q[i], +q[i + 1]);
    } else if (/^<(circle|ellipse)/.test(t)) {
      const x = v('rx') || v('r'),
        y = v('ry') || v('r');
      put(v('cx') - x, v('cy') - y);
      put(v('cx') + x, v('cy') + y);
    }
  }
  return [Math.floor(a - g), Math.floor(b - g), Math.ceil(c - a + 2 * g), Math.ceil(d - b + 2 * g)];
};
// a closed list of points -> the same moved: at a place, turned (radians), larger
const put = (L, [x, y], a = 0, z = 1) => {
  const c = Math.cos(a) * z,
    s = Math.sin(a) * z;
  return L.map(p => [x + p[0] * c - p[1] * s, y + p[0] * s + p[1] * c, ...p.slice(2)]);
};
module.exports = { ...K, M, rope, lookup, tufts, plumes, ticks, stalks, thatch, box, put };
