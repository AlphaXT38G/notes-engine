// What is painted on Varvara: great peonies, rowan (its leaves by pairs, its berries by bunches), long leaves, tendrils, a bird with a
// trailing tail. Every motif is told on a flat plane, then laid on her skin by a function f(x, y) -> the point where it is seen
// (map() of varvara-kit.js), so it bends with the wood and goes round her.
//   module(pens) -> { peony, bud, leaf, rowan, berries, tendril, bird, border }; C: which colours (PAINT of the pens).
module.exports = K => {
  const { F, path, line, ribbon, along, outline, mix, clamp, rnd, sm, PAINT } = K,
    PI = Math.PI,
    G = (f, L) => L.map(p => f(p[0], p[1])),
    thin = (f, L, w, step = 5) => {
      // a tapered stroke of the finest brush
      const Q = line(
          L.map(p => [p[0], p[1], 1]),
          step
        ),
        n = Q.length - 1;
      return ribbon(Q.map((q, i) => [...f(q[0], q[1]), (w / 2) * Math.pow(Math.sin(PI * (0.06 + (0.9 * i) / n)), 0.7) + 0.15]));
    },
    shape = (f, L) => path(G(f, outline(L).P));

  // ---------- one petal: from (0, 0) outwards along the angle a; r: how long, w: how wide (as an angle), in the plane squashed by z
  const petal = (o, a, r, w, r0 = 0.12, wild = 0) => {
    const p = (u, k) => {
      const b = a + k * w,
        q = r * u;
      return [o.x + Math.cos(b) * q, o.y + Math.sin(b) * q * o.z];
    };
    const lobe = [
      [r0, -0.2],
      [0.36, -0.7],
      [0.68, -1],
      [0.9, -0.82],
      [0.96, -0.52],
      [0.93 + wild, -0.3],
      [1.03, -0.02],
      [0.94 - wild, 0.26],
      [0.97, 0.5],
      [0.88, 0.84],
      [0.66, 1],
      [0.34, 0.68],
      [r0, 0.2]
    ];
    return { p, L: lobe.map(([u, k]) => p(u, k)) };
  };
  // a great peony, open. R: its size; seen a little from the side (z); C: { a: its petals behind, b: those before, c: their tips, d: its
  // heart, e: the fine lines, g: the grains }
  const RED = { a: PAINT.wine, b: PAINT.red, c: PAINT.coral, d: PAINT.pale, e: PAINT.light, g: PAINT.gold, t: PAINT.black };
  const GILT = { a: PAINT.brown, b: PAINT.gold, c: PAINT.light, d: '#fff6d0', e: PAINT.wine, g: PAINT.red, t: PAINT.black };
  const peony = (f, x, y, R, o = {}) => {
    const C = o.C || RED,
      r = rnd(o.seed || 1),
      O = { x, y, z: o.z || 0.86 },
      rot = o.rot || 0;
    let h = '';
    const row = (n, q, wide, back, mid, tip, turn, dy, r0) => {
      const c = { ...O, y: y + dy * R };
      for (let j = 0; j < n; j++) {
        const i = (j * 2) % n === 0 && j ? j : j,
          a = rot + turn + (i / n) * 2 * PI + (r() - 0.5) * 0.16,
          z = R * q * (0.94 + 0.12 * r()),
          P = petal(c, a, z, wide, r0, 0.05 * r()),
          p = P.p,
          edge = [
            p(0.68, -1),
            p(0.9, -0.82),
            p(0.96, -0.52),
            p(0.94, -0.3),
            p(1.03, -0.02),
            p(0.94, 0.26),
            p(0.97, 0.5),
            p(0.88, 0.84),
            p(0.66, 1)
          ];
        const inner = [
          p(0.6, 0.9),
          p(0.8, 0.66),
          p(0.86, 0.4),
          p(0.78, 0.2),
          p(0.88, 0),
          p(0.8, -0.24),
          p(0.86, -0.46),
          p(0.74, -0.7),
          p(0.58, -0.92)
        ];
        h += F(shape(f, [...P.L.slice(0, -1), [...P.L[P.L.length - 1]]]), mid);
        // its foot in the shade, its tip in the light, both in points as a brush leaves them
        h += F(
          shape(f, [
            p(r0, -0.3),
            p(0.4, -0.7),
            p(0.62, -0.6),
            [...p(0.36, -0.24), 1],
            p(0.6, 0),
            [...p(0.36, 0.2), 1],
            p(0.66, 0.6),
            p(0.4, 0.74),
            p(r0, 0.3)
          ]),
          back
        );
        h += F(shape(f, [...edge, ...inner]), tip);
        h += F(
          [-0.56, -0.18, 0.2, 0.58].map(k => thin(f, [p(0.42, k * 0.7), p(0.66, k * 0.95), p(0.86, k)], R * 0.022)).join(''),
          C.e,
          0.9
        );
        h += F(
          thin(
            f,
            edge.map(e => e),
            R * 0.03,
            4
          ),
          C.e
        );
        h += F(thin(f, [p(r0, 0.24), p(0.36, 0.72), p(0.66, 1.03), p(0.86, 0.9)], R * 0.03), C.t, 0.8);
      }
    };
    row(8, 1, 0.46, C.a, C.b, C.c, 0.2, 0.04, 0.2);
    row(6, 0.74, 0.58, C.a, C.b, C.c, 0.55, -0.02, 0.12);
    row(5, 0.47, 0.66, C.b, C.c, C.d, 0.1, -0.05, 0.1);
    // its heart
    const D = [];
    for (let i = 0; i < 12; i++) {
      const a = i * 2.4,
        q = R * 0.055 * Math.sqrt(i);
      D.push([x + Math.cos(a) * q, y - 0.05 * R + Math.sin(a) * q * 0.86, R * 0.032]);
    }
    h += F(blob(f, x, y - 0.05 * R, R * 0.2), C.a) + F(D.map(d => blob(f, d[0], d[1], d[2])).join(''), C.g);
    return h;
  };
  const blob = (f, x, y, r, z = 1) => {
    const n = Math.max(7, Math.round(r * 0.9)); // the larger, the more points: no facets on a berry seen alone
    return path([...Array(n * 2)].map((_, i) => f(x + Math.cos((i / n) * PI) * r, y + Math.sin((i / n) * PI) * r * z)));
  };
  // the same, still shut
  const bud = (f, x, y, R, a, o = {}) => {
    const C = o.C || RED,
      p = (u, v) => [x + (Math.cos(a) * u - Math.sin(a) * v) * R, y + (Math.sin(a) * u + Math.cos(a) * v) * R],
      half = s => [p(-0.4, 0), p(-0.1, 0.52 * s), p(0.5, 0.5 * s), [...p(1.05, 0.12 * s), 1], p(0.5, -0.1 * s), p(0, -0.2 * s)];
    return (
      F(shape(f, [p(-0.4, 0), p(0, -0.62), p(0.6, -0.5), [...p(1.1, 0), 1], p(0.6, 0.5), p(0, 0.62)]), C.a) +
      F(shape(f, half(1)), C.b) +
      F(shape(f, half(-1)), C.b) +
      F(shape(f, [p(0.1, -0.5), p(0.55, -0.48), [...p(1.05, -0.1), 1], p(0.6, -0.26)]), C.c) +
      F(
        thin(f, [p(-0.2, 0.1), p(0.4, 0.14), p(1, 0.08)], R * 0.07) + thin(f, [p(-0.1, -0.52), p(0.5, -0.52), p(1.05, -0.1)], R * 0.07),
        C.e
      ) +
      leaf(
        f,
        [
          [...p(-0.6, 0), R * 0.04],
          [...p(-0.1, 0.5), R * 0.16],
          [...p(0.5, 0.74), 1]
        ],
        o.L
      ) +
      leaf(
        f,
        [
          [...p(-0.6, 0), R * 0.04],
          [...p(-0.1, -0.5), R * 0.16],
          [...p(0.5, -0.74), 1]
        ],
        o.L
      )
    );
  };

  // ---------- a long leaf along its rib [x, y, half width]: one half in the light, the other one darker, its rib
  // leaves on black, on vermilion (her icon has its own)
  const { LG, LB } = K.LEAVES || {
    LG: { a: PAINT.gold, b: PAINT.brown, e: PAINT.light },
    LB: { a: PAINT.black, b: PAINT.night, e: PAINT.gold }
  };
  const leaf = (f, P, C = LG, o = {}) => {
    const A = along(P, 8),
      half = (k, s = 1) =>
        path(G(f, A.side(0, 1, 0).concat(A.side(0, 1, t => k * s * (1 + (o.saw ? 0.16 * (1 - ((t * o.saw) % 1)) : 0))).reverse()))),
      w = Math.max(...P.map(p => p[2] || 0));
    return (
      F(half(1), C.b) +
      F(half(-1), C.a) +
      F(thin(f, A.side(0.02, 0.98, 0), Math.max(1, w * 0.2), 1), C.e) +
      (w > 7
        ? F(
            [0.2, 0.36, 0.52, 0.68]
              .flatMap(t => [
                thin(f, [A.at(t, 0), A.at(t + 0.12, 0.42), A.at(t + 0.2, 0.86)], w * 0.09, 4),
                thin(f, [A.at(t, 0), A.at(t + 0.12, -0.42), A.at(t + 0.2, -0.86)], w * 0.09, 4)
              ])
              .join(''),
            C.e,
            0.7
          )
        : '')
    );
  };
  // a leaf of rowan: narrow leaflets by pairs along a stalk that bends. P: the stalk; n: how many pairs
  const rowan = (f, P, n, long, C = LG, o = {}) => {
    const A = along(
      P.map(p => [p[0], p[1], 1]),
      8
    );
    let h = F(thin(f, A.side(0, 1, 0), o.w || 2.6, 1), C.e);
    for (let i = 0; i < n; i++) {
      const t = mix(0.16, 0.94, i / (n - 1 || 1)),
        a = A.at(t, 0),
        b = A.at(Math.min(1, t + 0.03), 0),
        c = A.at(t - 0.03, 0),
        d = Math.atan2(b[1] - c[1], b[0] - c[0]),
        l = long * (0.7 + 0.5 * Math.sin(PI * mix(0.2, 0.9, t)));
      for (const s of [-1, 1]) {
        const g = d + s * mix(1.15, 0.7, t),
          q = (u, v) => [a[0] + Math.cos(g) * l * u - Math.sin(g) * v * s, a[1] + Math.sin(g) * l * u + Math.cos(g) * v * s];
        h += leaf(
          f,
          [
            [...q(0.02, 0), 0.4],
            [...q(0.3, -l * 0.03), l * 0.13],
            [...q(0.66, -l * 0.02), l * 0.12],
            [...q(1, l * 0.06), 0.3]
          ],
          C
        );
      }
    }
    const e = A.at(1, 0),
      g = A.at(0.94, 0),
      d = Math.atan2(e[1] - g[1], e[0] - g[0]);
    return (
      h +
      leaf(
        f,
        [
          [...e, 0.4],
          [e[0] + Math.cos(d) * long * 0.4, e[1] + Math.sin(d) * long * 0.4, long * 0.13],
          [e[0] + Math.cos(d) * long, e[1] + Math.sin(d) * long, 0.3]
        ],
        C
      )
    );
  };
  // a berry: its light, its dark star
  const berry = (f, x, y, r, C) =>
    F(blob(f, x, y, r * 1.12), C.t) +
    F(blob(f, x, y, r), C.b) +
    F(blob(f, x + r * 0.16, y + r * 0.2, r * 0.76), C.a, 0.55) +
    F(blob(f, x - r * 0.1, y - r * 0.1, r * 0.7), C.b) +
    F(blob(f, x - r * 0.3, y - r * 0.32, r * 0.34), C.c) +
    F(blob(f, x - r * 0.36, y - r * 0.4, r * 0.15), C.w || '#fff3df') +
    F(
      [0, 1.26, 2.51, 3.77, 5.03]
        .map(a => blob(f, x + r * 0.34 + Math.cos(a) * r * 0.17, y + r * 0.46 + Math.sin(a) * r * 0.17, r * 0.09))
        .join(''),
      C.t
    );
  // a bunch of them, n, hanging from (x, y): the lines of their stalks, then the berries, those behind first
  const berries = (f, x, y, n, r, o = {}) => {
    const C = o.C || RED,
      q = rnd(o.seed || 3),
      B = [];
    for (let i = 0; i < n; i++) {
      const a = i * 2.4 + 0.6,
        d = r * 1.05 * Math.sqrt(i + 0.3);
      B.push([x + Math.cos(a) * d * (o.wide || 1.25), y + r * 2.6 + Math.sin(a) * d * 0.85, r * (0.88 + 0.2 * q())]);
    }
    B.sort((a, b) => a[1] - b[1]);
    return (
      F(
        B.map(b =>
          thin(
            f,
            [
              [x, y - r],
              [mix(x, b[0], 0.6), mix(y, b[1], 0.35)],
              [b[0], b[1]]
            ],
            1.8
          )
        ).join(''),
        o.stalk || PAINT.gold
      ) + B.map(b => berry(f, b[0], b[1], b[2], C)).join('')
    );
  };
  // a tendril: it leaves (x, y) at the angle a and rolls up. s: its size, k: to which side
  const tendril = (f, x, y, a, s, k = 1, w = 3, c = PAINT.gold) => {
    const L = [];
    let g = a,
      p = [x, y];
    for (let i = 0; i < 26; i++) {
      L.push(p);
      const u = i / 25;
      p = [p[0] + Math.cos(g) * s * 0.072 * (1 - 0.66 * u), p[1] + Math.sin(g) * s * 0.072 * (1 - 0.66 * u)];
      g += k * mix(0.02, 0.46, u);
    }
    const e = L[L.length - 1],
      n = L.length - 1;
    return F(ribbon(L.map((q, i) => [...f(q[0], q[1]), (w / 2) * mix(1, 0.4, i / n)])) + blob(f, e[0], e[1], w * 0.95), c);
  };

  // ---------- the bird. It looks to the left, its tail trails behind and up; s: its size. C as for a flower
  const bird = (f, x, y, s, o = {}) => {
    const C = o.C || GILT,
      W = o.W || RED,
      z = o.flip ? -1 : 1,
      q = (u, v) => [x + u * s * z, y + v * s],
      P = L => L.map(p => [...q(p[0], p[1]), ...p.slice(2)]),
      plume = (L, w, A, eye) =>
        leaf(
          f,
          L.map((p, i) => [...q(p[0], p[1]), w * s * [0.3, 0.8, 1, 0.9, 0.2][Math.round((i / (L.length - 1)) * 4)]]),
          A
        ) +
        (eye
          ? F(blob(f, ...q(...eye), s * 0.058), W.a) + F(blob(f, ...q(...eye), s * 0.036), C.c) + F(blob(f, ...q(...eye), s * 0.016), W.a)
          : '');
    const T1 = { a: C.b, b: C.a, e: C.c },
      T2 = { a: W.b, b: W.a, e: C.c };
    return (
      plume(
        [
          [0.16, 0.1],
          [0.42, 0.2],
          [0.72, 0.12],
          [0.94, -0.12],
          [0.9, -0.36]
        ],
        0.075,
        T2,
        [0.93, -0.2]
      ) +
      plume(
        [
          [0.16, 0.06],
          [0.42, 0.06],
          [0.66, -0.1],
          [0.78, -0.36],
          [0.66, -0.58]
        ],
        0.07,
        T1,
        [0.76, -0.4]
      ) +
      plume(
        [
          [0.14, 0.12],
          [0.4, 0.32],
          [0.72, 0.36],
          [1, 0.22],
          [1.12, 0.02]
        ],
        0.066,
        T1,
        [1.05, 0.12]
      ) +
      // the wing behind
      [0, 1, 2, 3]
        .map(i =>
          plume(
            [
              [-0.08, -0.06],
              [0.0 + i * 0.05, -0.26],
              [0.02 + i * 0.1, -0.48 + i * 0.05],
              [0.1 + i * 0.13, -0.7 + i * 0.09]
            ],
            0.056,
            i % 2 ? T1 : T2
          )
        )
        .join('') +
      // the body, the neck, the head
      F(
        shape(
          f,
          P([
            [-0.52, -0.3],
            [-0.42, -0.38],
            [-0.32, -0.32],
            [-0.27, -0.18],
            [-0.12, -0.12],
            [0.1, -0.06],
            [0.26, 0.08],
            [0.1, 0.2],
            [-0.14, 0.24],
            [-0.33, 0.12],
            [-0.4, -0.06],
            [-0.43, -0.2]
          ])
        ),
        C.b
      ) +
      F(
        shape(
          f,
          P([
            [-0.38, -0.02, 1],
            [-0.3, 0.02],
            [-0.12, 0.1],
            [0.24, 0.09, 1],
            [0.1, 0.2],
            [-0.14, 0.24],
            [-0.33, 0.12]
          ])
        ),
        C.a
      ) +
      F(
        shape(
          f,
          P([
            [-0.5, -0.31],
            [-0.42, -0.37],
            [-0.34, -0.31],
            [-0.3, -0.18],
            [-0.2, -0.1, 1],
            [-0.34, -0.12],
            [-0.4, -0.24]
          ])
        ),
        C.c
      ) +
      F(
        shape(
          f,
          P([
            [-0.5, -0.33, 1],
            [-0.68, -0.25, 1],
            [-0.5, -0.25]
          ])
        ),
        W.b
      ) +
      F(blob(f, ...q(-0.43, -0.3), s * 0.026), W.a) +
      F(
        [0, 1, 2]
          .map(i =>
            thin(
              f,
              P([
                [-0.4 + i * 0.02, -0.38],
                [-0.38 + i * 0.06, -0.48],
                [-0.42 + i * 0.1, -0.58 + i * 0.03]
              ]),
              s * 0.02
            )
          )
          .join('') + [0, 1, 2].map(i => blob(f, ...q(-0.42 + i * 0.1, -0.59 + i * 0.03), s * 0.026)).join(''),
        W.c
      ) +
      // scales on its breast
      F(
        [
          [-0.3, 0.0],
          [-0.2, 0.05],
          [-0.1, 0.09],
          [-0.22, 0.13],
          [-0.1, 0.17],
          [0.02, 0.13]
        ]
          .map(([u, v]) =>
            thin(
              f,
              P([
                [u - 0.045, v - 0.03],
                [u, v + 0.02],
                [u + 0.045, v - 0.03]
              ]),
              s * 0.022
            )
          )
          .join(''),
        W.a
      ) +
      // the wing before
      [0, 1, 2, 3]
        .map(i =>
          plume(
            [
              [-0.16, 0.0],
              [-0.06 + i * 0.05, -0.12],
              [0.06 + i * 0.09, -0.24 + i * 0.05],
              [0.2 + i * 0.13, -0.38 + i * 0.11]
            ],
            0.05,
            i % 2 ? T2 : { a: C.c, b: C.b, e: W.a }
          )
        )
        .join('') +
      F(
        shape(
          f,
          P([
            [-0.24, 0.02],
            [-0.16, -0.1],
            [-0.04, -0.12],
            [0.06, -0.02],
            [0.0, 0.07],
            [-0.14, 0.09]
          ])
        ),
        W.b
      ) +
      F(
        thin(
          f,
          P([
            [-0.24, 0.02],
            [-0.16, -0.1],
            [-0.04, -0.12],
            [0.06, -0.02]
          ]),
          s * 0.026
        ) +
          thin(
            f,
            P([
              [-0.16, 0.04],
              [-0.1, -0.04],
              [0, -0.03]
            ]),
            s * 0.02
          ),
        C.c
      )
    );
  };

  // ---------- a band of small signs between two lines, all round: drops and points. T: turned(); y: its height, h
  const border = (T, y, h, o = {}) => {
    const R = T.r(y),
      n = Math.round((2 * PI * R) / (h * (o.gap || 1.1))),
      t0 = (o.phase || 0) * ((2 * PI) / n);
    let h1 = '',
      h2 = '';
    for (let i = 0; i < n; i++) {
      let t = t0 + (i / n) * 2 * PI;
      t -= 2 * PI * Math.round(t / (2 * PI));
      if (Math.abs(t) > PI / 2) continue;
      const f = T.map(t, y);
      if (i % 2) h1 += blob(f, 0, h * 0.5, h * 0.2);
      else
        h2 += shape(f, [
          [0, h * 0.04, 1],
          [h * 0.34, h * 0.5],
          [0, h * 0.96, 1],
          [-h * 0.34, h * 0.5]
        ]);
    }
    return F(h2, o.a || PAINT.gold) + F(h1, o.b || PAINT.coral);
  };
  return { peony, bud, leaf, rowan, berry, berries, tendril, bird, border, blob, thin, shape, RED, GILT, LG, LB, sm, clamp };
};
