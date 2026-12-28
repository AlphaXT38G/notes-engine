// What the drawings of Fuchi share: his materials by night, and the pens for what covers him: a wet, speckled skin, claws and webs,
// plaited straw, paper. They stand on hyoga-kit.js (pieces in flat tones, ink of changing width, the two lights, straw, boxes).
const H = require('./hyoga-kit.js');
const { INK, MOON, WARM, F, mix, clamp, rnd, far, path, flat, line, ribbon, stroke, ink, along, put, frame } = H;

const m = (c, cj, co, cn, cl = MOON, fr = WARM, t = INK) => ({ c, cj, co, cn, cl, fr, t });
const M = {
  GREEN: m('#285a5e', '#46897f', '#1b3a50', '#14253f', '#d3f6ff'), // his back and limbs: bottle green, going to blue black
  FAR: m('#214a55', '#38706f', '#182f47', '#121f39', '#a9d3e8'), // the same on the far side
  PALE: m('#a5c6b4', '#e0edd2', '#6f979c', '#476684', '#ffffff'), // celadon: throat, belly, the inside of his limbs
  WEB: m('#6fa8a0', '#a9d8bf', '#41707f', '#2b4c68', '#e6fff6'),
  SHELL: m('#5b4a5e', '#927c80', '#39304f', '#231e3c', '#e9defa'),
  RIM: m('#75607a', '#b59c94', '#4a3c5c', '#2c2443', '#f3e8ff'),
  MOSS: m('#6f8f4a', '#b3c768', '#456550', '#2b4448', '#eaffc4'),
  WEED: m('#2f6b52', '#5fa36c', '#1f4449', '#152c3c', '#d6ffd9'),
  HAIR: m('#1c1b40', '#41528f', '#121130', '#0b0a22', '#c9dcff'),
  BEAK: m('#3d3348', '#8d7d8a', '#272037', '#171329', '#efe4f0'),
  CLAW: m('#35304c', '#857f9c', '#211d38', '#141128', '#e6e6ff'),
  BONE: m('#cfc2bb', '#fff8ea', '#9486a2', '#625680', '#ffffff'),
  WATER: m('#3f9fc6', '#a9eaf7', '#24689f', '#173f78', '#ffffff', '#d6fbff'),
  STRAW: m('#a69279', '#e6d5a6', '#76627c', '#4a3a5c', '#eef2ff'),
  PAPER: m('#d9d6ea', '#ffffff', '#a19cc6', '#6d6899', '#ffffff'),
  NET: m('#a28f86', '#ddccae', '#6a5672', '#43345a', '#eef2ff'),
  STONE: m('#6c7096', '#aab0d6', '#454870', '#2b2c50', '#eef2ff'),
  GOURD: m('#b9804e', '#efc07c', '#7b4a4c', '#4c2d43', '#fff0d2'),
  CORD: m('#a82c46', '#ec6a5e', '#651b42', '#3b1032', '#ffd0ca'),
  WOOD: m('#6d4f4c', '#a98468', '#44304a', '#2a1e3a', '#eadcf0'),
  FLESH: m('#7a3358', '#c46c84', '#4a1d44', '#2c1032', '#ffd3d6'),
  SNAIL: m('#a7774f', '#e6be86', '#6c4650', '#432a42', '#fff0d8'),
  SLUG: m('#8f8fa8', '#d6d8e4', '#5d5c80', '#432a42', '#fff0d8'),
  FEATHER: m('#8d8bb0', '#c9cae6', '#5f5d88', '#413f68', '#ffffff'),
  FOAM: m('#dff4fb', '#ffffff', '#9fcfe4', '#6a9fca', '#ffffff', '#d6fbff')
};
// what is painted without a material: his eyes
const EYE = { iris: '#ffb02e', hot: '#ffe08a', low: '#c9641f', pit: '#120e26', glow: '#ff9d2e', moon: '#ffe9ee' };

// ---------- the frame of a bone, told in parts of its length: (t, v), t from A (0) to B (1), v across in units (v < 0: its front)
const bone = (A, B) => {
  const f = frame(A, B),
    g = (t, v) => f(t * f.len, v);
  g.L = L => L.map(p => [...g(p[0], p[1]), ...p.slice(2)]);
  g.len = f.len;
  g.dir = f.dir;
  return g;
};
let nb = 0;
// the pens, made of a set of materials, a way to draw a piece and a colour of ink: his own art has others (fuchi-art-kit.js)
const pens = ({ M, piece, INK }) => {
  // a shape of its own inside a piece: its tones are cut by it, it has no ink unless one is given
  const patch = (L, S, o = {}) => piece(L, S, { w: 0, moon: 0, warm: 0, ...o });

  // ---------- the speckles of a frog: dark blots of all sizes that never touch, a pale edge on their side of the light.
  // f(a, b): a, b from 0 to 1 over the skin; keep(a, b): how likely one is there
  const spots = (f, S, o = {}) => {
    const { n = 26, size = 9, seed = 1, keep, gap = 1.5, op = 0.75 } = o,
      r = rnd(seed),
      done = [];
    let dark = '',
      light = '';
    for (let i = 0; i < n * 5 && done.length < n; i++) {
      const a = r(),
        b = r(),
        z = size * (0.35 + 0.9 * r() * r() + 0.2 * r()),
        p = f(a, b);
      if ((keep && r() > keep(a, b)) || done.some(q => far(p, q) < (z + q[2]) * gap)) continue;
      done.push([...p, z]);
      const w = r() * 6.28,
        N = z > size * 0.7 ? 7 : 5,
        e = 0.72 + r() * 0.3,
        P = [...Array(N)].map((_, k) => {
          const t = w + (k / N) * 6.283,
            q = z * (0.78 + r() * 0.44);
          return [p[0] + Math.cos(t) * q, p[1] + Math.sin(t) * q * e];
        });
      dark += flat(P);
      if (z > size * 0.5)
        light += ribbon(
          [...Array(6)].map((_, k) => {
            const t = 2.5 + k * 0.42;
            return [p[0] + Math.cos(t) * z * 1.22, p[1] + Math.sin(t) * z * 1.22 * e, 0.3 + 1.1 * Math.sin((Math.PI * (k + 0.5)) / 6)];
          })
        );
    }
    return F(dark, S.cn, op) + F(light, S.cj, 0.75);
  };
  // light on wet skin: short full strokes, each [points, width]
  const wet = (L, c = M.GREEN.cl, op = 0.9) => F(L.map(([P, w]) => stroke(P, w, { a: 0.15, b: 0.1 })).join(''), c, op);

  // ---------- a finger or a toe along [x, y, half width], from its root (open: no ink) to the root of its claw.
  // c: length of the claw, hook: the way it bends (1: to the left of who goes down), pad: we see its inside, in that material;
  // shut: its root is seen too (a folded finger)
  const digit = (P, o = {}) => {
    const { c = 34, S = M.GREEN, hook = 1, pad, w = 5, seed = 1 } = o,
      A = along(P),
      n = P.length - 1,
      e = P[n],
      b = P[n - 1],
      a = Math.atan2(e[1] - b[1], e[0] - b[0]),
      s = (e[1] - P[0][1]) * 0.8 - (e[0] - P[0][0]) * 0.6 > 0 ? 1 : -1, // the side of the light
      h = e[2] * 0.82,
      q = hook * c * 0.3,
      at = L => put(L, [e[0], e[1]], a);
    const claw = piece(
      at([
        [-8, -h, 1],
        [8, -h * 1.02],
        [c * 0.55, -h * 0.5 + q * 0.3],
        [c, q, 1],
        [c * 0.5, h * 0.56 + q * 0.5],
        [6, h * 1.02],
        [-8, h, 1]
      ]),
      M.CLAW,
      {
        lit: [
          at([
            [-8, s * h * 1.1, 1],
            [8, s * h * 1.1],
            [c * 0.55, s * h * 0.7 + q * 0.4],
            [c, q, 1],
            [c * 0.45, s * h * 0.1 + q * 0.4],
            [-8, s * h * 0.2, 1]
          ])
        ],
        bright: [
          at([
            [2, s * h * 0.75, 1],
            [c * 0.3, s * h * 0.66 + q * 0.1],
            [c * 0.62, s * h * 0.34 + q * 0.4, 1],
            [c * 0.3, s * h * 0.36]
          ])
        ],
        moon: 0,
        warm: 0,
        w: w * 0.84
      }
    );
    // its line and its light rise little by little from the root: no cut end shows on the palm
    const R1 = A.side(0, 1, -1),
      R2 = A.side(0, 1, 1).reverse(),
      tip = [...Array(5)].map((_, i) => {
        const t = -Math.PI / 2 + (Math.PI * (i + 1)) / 6;
        return [e[0] + Math.cos(a + t) * e[2] * 0.75, e[1] + Math.sin(a + t) * e[2]];
      }),
      pts = [...R1, ...tip, ...R2],
      O = { P: pts, open: pts.map((_, i) => !o.shut && i === pts.length - 1) };
    if (!o.shut)
      O.k = O.r = pts.map((_, i) => {
        const t = i < R1.length ? i / R1.length : i >= pts.length - R2.length ? (pts.length - 1 - i) / R2.length : 1;
        return clamp((t - 0.03) / 0.24);
      });
    const crease = (o.folds || [0.42, 0.7])
      .map(t =>
        [-0.012, 0.03]
          .map((d, i) =>
            stroke(
              [-0.62, 0, 0.62].map(k => A.at(t + d + 0.022 * Math.cos(k * 2), k * (i ? 0.7 : 1))),
              i ? 2.4 : 3.4,
              { a: 0.3, b: 0.3 }
            )
          )
          .join('')
      )
      .join('');
    return (
      claw +
      piece(O, S, {
        as: 'digit',
        lit: [A.strip(0.04, 0.98, s * 1.1, t => s * (0.3 + 0.18 * Math.sin(t * 11 + seed)))],
        shade: [A.strip(0, 1, t => -s * (0.32 + 0.14 * Math.sin(t * 9 + seed)), -s * 1.1)],
        deep: [A.strip(0, 1, -s * 0.76, -s * 1.1)],
        over:
          (pad
            ? F(A.strip(0, 1, -0.62, 0.66), pad.co) +
              F(A.strip(0, 1, s > 0 ? -0.3 : -0.66, s > 0 ? 0.66 : 0.3), pad.c) +
              F(
                [
                  [0.06, 0.38],
                  [0.45, 0.66],
                  [0.73, 0.97]
                ]
                  .map(([u, v]) => A.strip(u, v, t => s * (0.1 + 0.3 * (1 - Math.sin(Math.PI * t))), s * 0.6))
                  .join(''),
                pad.cj
              )
            : '') +
          F(crease, pad ? pad.cn : S.cn, 0.9) +
          wet(
            [
              [[A.at(0.5, s * 0.62), A.at(0.6, s * 0.66)], 3],
              [[A.at(0.8, s * 0.55), A.at(0.9, s * 0.5)], 3.4]
            ],
            S.cl
          ),
        moon: 3.6,
        warm: 3,
        w
      })
    );
  };
  // the web between two fingers P and Q (the same lists): held near their ends, hollow between; its ribs
  const web = (P, Q, o = {}) => {
    const A = along(P),
      B = along(Q),
      k = o.reach || 0.84,
      S = o.S || M.WEB,
      a = A.at(k, 0),
      b = B.at(k, 0),
      z = [mix(A.at(0, 0)[0], B.at(0, 0)[0], 0.5), mix(A.at(0, 0)[1], B.at(0, 0)[1], 0.5)],
      y = [mix(a[0], b[0], 0.5), mix(a[1], b[1], 0.5)],
      hollow = o.hollow === undefined ? 0.34 : o.hollow,
      c = [mix(y[0], z[0], hollow), mix(y[1], z[1], hollow)];
    const L = [
      [...A.at(0, 0), 3],
      [...A.at(k * 0.5, 0), 2],
      [...a, 1],
      [mix(a[0], c[0], 0.6), mix(a[1], c[1], 0.6)],
      c,
      [mix(b[0], c[0], 0.6), mix(b[1], c[1], 0.6)],
      [...b, 3],
      [...B.at(k * 0.5, 0), 2]
    ];
    const ribs = [0.3, 0.5, 0.7]
      .map(t =>
        stroke(
          [
            [mix(z[0], c[0], 0.1), mix(z[1], c[1], 0.1)],
            [mix(mix(a[0], b[0], t), c[0], 0.5), mix(mix(a[1], b[1], t), c[1], 0.5)]
          ],
          2.6,
          { a: 0.1, b: 0.6 }
        )
      )
      .join('');
    return piece(L, S, {
      as: 'web',
      lit: [
        [
          [...a, 1],
          [mix(a[0], c[0], 0.6), mix(a[1], c[1], 0.6)],
          c,
          [mix(b[0], c[0], 0.6), mix(b[1], c[1], 0.6)],
          [...b, 1],
          [mix(c[0], z[0], 0.3), mix(c[1], z[1], 0.3)]
        ]
      ],
      shade: [
        [
          [...z, 1],
          [...A.at(k * 0.55, 0), 1],
          [mix(c[0], z[0], 0.55), mix(c[1], z[1], 0.55)],
          [...B.at(k * 0.55, 0), 1]
        ]
      ],
      over: F(ribs, S.cn, 0.8),
      moon: 3,
      warm: 0,
      w: o.w || 4.2
    });
  };

  // ---------- plaited straw along a line, r half its width: strands that come in from each edge in turn and go under the next one
  const braid = (P, r, o = {}) => {
    const S = o.S || M.STRAW,
      Q = line(P, 14),
      s = [0];
    for (let i = 1; i < Q.length; i++) s.push(s[i - 1] + far(Q[i - 1], Q[i]));
    const end = s[s.length - 1],
      N = Math.max(2, Math.round(end / (r * (o.pitch || 0.82)))),
      g = end / N;
    const at = (d, v) => {
      let i = 1;
      while (i < Q.length - 1 && s[i] < d) i++;
      const a = Q[i - 1],
        b = Q[i],
        l = far(a, b) || 1,
        t = (d - s[i - 1]) / l;
      return [mix(a[0], b[0], t) - ((b[1] - a[1]) / l) * v * r, mix(a[1], b[1], t) + ((b[0] - a[0]) / l) * v * r];
    };
    const id = [...Array(41)].map((_, i) => (end * i) / 40),
      bump = (d, k) => 0.93 + 0.09 * Math.abs(Math.sin(((d / g + (k > 0 ? 0 : 1)) * Math.PI) / 2)),
      fine = [...Array(N * 6 + 1)].map((_, i) => (end * i) / (N * 6)),
      pts = [...fine.map(d => at(d, -bump(d, -1))), ...[...fine].reverse().map(d => at(d, bump(d, 1)))];
    let h = '';
    for (let i = -2; i <= N + 1; i++) {
      const k = i % 2 ? 1 : -1,
        p = (a, v) => at(clamp((i + a) * g, -g, end + g), v * k),
        leaf = [[...p(-0.5, 1.15), 1], [...p(0.7, 1.15), 1], p(1.35, 0.5), [...p(2.2, -0.36), 1], p(1.2, -0.3), p(0.3, 0.3)];
      h +=
        F(flat(leaf), k < 0 ? S.c : S.co) +
        F(flat([[...p(-0.1, 1.1), 1], p(0.6, 0.66), p(1.2, 0.2), [...p(1.9, -0.3), 1], p(1.1, -0.1), p(0.3, 0.46)]), k < 0 ? S.cj : S.c) +
        F(
          [0.32, 0.6]
            .map(z => stroke([p(-0.3 + z, 1.05), p(0.5 + z * 0.8, 0.5), p(1.5 + z * 0.3, -0.24)], 2.2, { a: 0.3, b: 0.1 }))
            .join(''),
          S.cn,
          0.8
        ) +
        F(stroke([p(-0.5, 1.1), p(0.3, 0.3), p(1.2, -0.3), p(2.2, -0.36)], 4, { a: 0.6, b: 0.2 }), INK);
    }
    return patchwork(pts, F(path(pts), S.c) + h + (o.top || ''), o.w || 5.6, id.length);
  };
  // anything drawn inside a closed list of points, then its line
  const patchwork = (pts, svg, w = 5.4) => {
    const id = 'fuchi' + ++nb;
    return (
      `<clipPath id="${id}"><path d="${path(pts)}"/></clipPath><g clip-path="url(#${id})">${svg}</g>` +
      F(ink({ P: pts, open: pts.map(() => false) }, w, 0.55), INK)
    );
  };
  // ---------- a paper streamer folded in lightning, hanging along a line: `n` leaves, each stepping aside from the one above
  const shide = (P, w, n = 4) => {
    const S = M.PAPER,
      A = along(P.map(p => [p[0], p[1], w]));
    let h = '';
    for (let i = n - 1; i >= 0; i--) {
      const a = (i - 0.12) / n,
        b = (i + 1.14) / n,
        k = i % 2 ? 0.34 : -0.34,
        e = i % 2 ? 0.16 : -0.16,
        q = (t, v) => A.at(clamp(mix(a, b, t)), v + k),
        L = [
          [...q(0.08 - e, -0.82), 1],
          [...q(0.08 + e, 0.82), 1],
          [...q(0.92 + e, 0.82), 1],
          [...q(0.92 - e, -0.82), 1]
        ];
      h += piece(L, S, {
        lit: [
          [
            [...q(0, -1), 1],
            [...q(0, 0.2), 1],
            [...q(1, -0.1), 1],
            [...q(1, -1), 1]
          ]
        ],
        // the fold it hangs from, in the shade of the leaf above
        shade: i
          ? [
              [
                [...q(0, i % 2 ? -1 : 0.1), 1],
                [...q(0, i % 2 ? -0.1 : 1), 1],
                [...q(0.42, i % 2 ? -0.1 : 1), 1],
                [...q(0.42, i % 2 ? -1 : 0.1), 1]
              ]
            ]
          : [],
        moon: 3,
        warm: 3,
        w: 4.4
      });
    }
    return h;
  };
  return { patch, spots, wet, digit, web, braid, patchwork, shide };
};
module.exports = { ...H, m, M, EYE, bone, pens, ...pens({ M, piece: H.piece, INK }) };
