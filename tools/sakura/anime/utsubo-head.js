// Utsubo's head: a tall pitcher of ivory, its ribbed rim, the lid that falls over it like a hood, the amber light inside; and her mane,
// long stalks of sundew. No face: what she feels is told by the lid, how far it is open, and the light
// (head('calm'|'shout'|'hurt'|'closed')). The mouth of the pitcher is an ellipse, very oblique, high at the back: angle 0 at the hinge
// of the lid, 180 at the lip (in front, on the left), 90 on our side, 270 on the far side. The lid is a leaf folded along its keel; its
// long tip hangs in front of the lip, so that the light only shows as an almond on our side: an eye rather than a mouth.
const PI = Math.PI;
const PTS = {
  // the joints of the mane
  maneA: [
    [606, 96],
    [672, 8],
    [782, -42],
    [908, -22],
    [1014, 58]
  ],
  maneB: [
    [612, 108],
    [722, 62],
    [838, 96],
    [928, 192],
    [984, 316]
  ],
  maneC: [
    [612, 122],
    [702, 152],
    [770, 246],
    [806, 370],
    [822, 508]
  ],
  maneD: [
    [604, 136],
    [656, 214],
    [680, 326],
    [680, 442],
    [702, 560]
  ]
};
const HINGE = [612, 92],
  C = [530, 160],
  TILT = (-41 * PI) / 180,
  A0 = 102,
  B0 = 35;
module.exports = K => {
  const { F, MAT, mix, sm, clamp, path, line, ribbon, piece, far, along, vine, lashes, drop, noise, rnd } = K,
    { IV, LQ, PL, AM, JA, JD } = MAT;
  const mouth = (deg, da = 0, db = 0, open = 1) => {
    const t = (deg * PI) / 180,
      x = Math.cos(t) * (A0 + da),
      y = Math.sin(t) * (B0 * open + db);
    return [C[0] + x * Math.cos(TILT) - y * Math.sin(TILT), C[1] + x * Math.sin(TILT) + y * Math.cos(TILT)];
  };
  const arc = (a, b, da, db, open, n = 28) => [...Array(n + 1)].map((_, i) => mouth(mix(a, b, i / n), da, db, open));
  const along1 = (L, u) => {
    const t = clamp(u) * (L.length - 1),
      i = Math.min(L.length - 2, Math.floor(t));
    return [mix(L[i][0], L[i + 1][0], t - i), mix(L[i][1], L[i + 1][1], t - i)];
  };
  const even = (L, k = 12) =>
      line(
        L.map(p => [p[0], p[1], 1]),
        k
      ),
    call = (f, t) => (typeof f === 'function' ? f(t) : f);

  // ---------- the pitcher. on(u, v): a point of its skin, u from the foot (0) to the rim (1), v from its left edge (-1) to its right
  // one (1)
  const LEFT = even([
      [520, 402],
      [486, 366],
      [468, 322],
      [472, 280],
      [482, 250],
      [462, 232]
    ]),
    RIGHT = even([
      [566, 404],
      [598, 366],
      [610, 316],
      [598, 258],
      [592, 198],
      [618, 124]
    ]);
  const on = (u, v) => {
    const l = along1(LEFT, u),
      r = along1(RIGHT, u),
      k = Math.sin((v * PI) / 2),
      z = Math.cos((v * PI) / 2);
    return [mix(l[0], r[0], (k + 1) / 2), mix(l[1], r[1], (k + 1) / 2) + z * mix(10, 40, u)];
  };
  const strip = (u0, u1, a, b) => {
    const P = [],
      Q = [];
    for (let i = 0; i <= 18; i++) {
      const t = i / 18,
        u = mix(u0, u1, t);
      P.push(on(u, call(a, t)));
      Q.push(on(u, call(b, t)));
    }
    return path(P.concat(Q.reverse()));
  };
  const b1 = noise(5),
    r = rnd(4);
  // the plum veins: long ones from the foot to the rim, joined by small ones; blotches between them, denser near the rim
  const long = [-0.86, -0.58, -0.3, -0.02, 0.27, 0.54, 0.8],
    wav = (i, u) => long[i] + 0.06 * Math.sin(u * 8 + i * 1.7) + 0.05 * (b1(u * 9, i * 3) - 0.5);
  const veins = long.map((_, i) =>
    ribbon(
      [...Array(25)].map((_, j) => {
        const u = mix(0.05, 1.02, j / 24);
        return [...on(u, wav(i, u)), mix(0.6, 2.1, u)];
      })
    )
  );
  const cross = long.slice(0, -1).flatMap((_, i) =>
    [...Array(6)].map((_, j) => {
      const u = 0.22 + (j + 0.8 * r()) * 0.13,
        d = (r() - 0.5) * 0.12;
      return ribbon(
        [...Array(6)].map((_, k) => {
          const t = k / 5,
            w = u + d * t + 0.016 * Math.sin(t * PI);
          return [...on(w, mix(wav(i, w), wav(i + 1, w), t)), 0.8 * Math.sin(PI * (t * 0.8 + 0.1))];
        })
      );
    })
  );
  const spots = long.slice(0, -1).flatMap((_, i) =>
    [...Array(7)].map((_, j) => {
      const u = 0.4 + j * 0.088 + r() * 0.04,
        h = 0.016 + 0.034 * u * (0.4 + r()),
        w = 0.04 + 0.05 * r(),
        v = (wav(i, u) + wav(i + 1, u)) / 2 + (r() - 0.5) * 0.08;
      return path(
        [...Array(9)].map((_, k) => {
          const a = (k / 9) * 2 * PI;
          return on(u + Math.cos(a) * h * 1.7, v + Math.sin(a) * w);
        })
      );
    })
  );
  // glow: how much of the liquid shines through the skin
  const pitcher = glow => {
    const P = [...LEFT.slice(0, -5), ...arc(180, 0, 4, 6, 1, 22), ...RIGHT.slice(0, -5).reverse(), [562, 414], [543, 419], [524, 412]],
      O = { P, open: P.map(() => false) };
    const lens = (u0, u1, a, b, w) =>
      strip(
        u0,
        u1,
        t => a - w * Math.sin(t * PI),
        t => b + w * Math.sin(t * PI)
      );
    const inside = glow
      ? F(lens(0.12, 0.74, -0.44, 0.22, 0.3), AM.cj, 0.24 * glow) +
        F(lens(0.18, 0.6, -0.26, 0.04, 0.26), AM.cj, 0.38 * glow) +
        F(lens(0.24, 0.46, -0.14, -0.08, 0.16), AM.cl, 0.5 * glow)
      : '';
    // the fringed wing that runs down its front, as on the wild ones: fine hairs, longer near the lip
    const wing = u => -0.66 + 0.06 * Math.sin(u * 5),
      ridge = ribbon(
        [...Array(20)].map((_, i) => {
          const u = mix(0.1, 0.97, i / 19);
          return [...on(u, wing(u)), 1.9];
        })
      );
    const hair = (u, v, h, i) => {
      const [x, y] = on(u, v);
      return [
        [x, y, 1.7],
        [x - h * 0.42, y + h * 0.3, 1.4],
        [x - h * 0.62, y + h * 0.95 + 3 * Math.sin(i * 2), 0.5]
      ];
    };
    const fringe = [...Array(9)].map((_, i) => hair(0.9 - i * 0.085, -0.97, 31 - i * 2.2 + 5 * Math.sin(i * 2.3), i)),
      comb = [...Array(9)].map((_, i) => hair(0.92 - i * 0.085, wing(0.92 - i * 0.085), 22 - i * 1.5 + 3 * Math.sin(i * 1.9), i));
    return (
      lashes(fringe, PL, { w: 2.6 }) +
      piece(O, IV, {
        lit: [
          strip(-0.05, 1.1, -1.2, t => -0.5 + 0.12 * Math.sin(t * 9)),
          strip(
            0.1,
            0.95,
            t => -0.3,
            t => -0.3 + 0.3 * Math.sin(t * PI)
          )
        ],
        shade: [strip(-0.05, 1.1, t => 0.46 - 0.1 * Math.sin(t * 7), 1.2), strip(-0.05, 0.1, -1.2, 1.2), strip(0.8, 1.1, -1.2, 1.2)],
        deep: [strip(-0.05, 0.9, t => 0.82 - 0.08 * Math.sin(t * 5), 1.2)],
        over:
          inside +
          F(spots.join(''), PL.cj, 0.5) +
          F(strip(0.84, 1.1, -1.2, 1.2), PL.c, 0.3) +
          F(veins.join(''), PL.c, 0.85) +
          F(cross.join(''), PL.c, 0.6) +
          F(ridge, PL.t, 0.9),
        moon: 7,
        warm: 6,
        w: 5.6
      }) +
      lashes(comb, PL, { w: 2.4 })
    );
  };

  // ---------- the rim: a collar of ribs rolled outwards, its outer edge cut by them. near: our side, seen from outside
  const rim = (from, to, near, light, open) => {
    const [o0, o1, i0, i1] = near ? [20, 25, -8, -7] : [13, 13, -6, -6],
      step = near ? 7.4 : 8.2,
      n = Math.round(Math.abs(to - from) / step),
      tooth = i => (i % 2 ? 0 : near ? 4.6 : 3);
    const out = [...Array(2 * n + 1)].map((_, i) => mouth(mix(from, to, i / 2 / n), o0 + tooth(i), o1 + tooth(i), open)),
      inn = arc(from, to, i0, i1, open),
      P = [...out, ...[...inn].reverse()];
    const ring = (a, b) => {
      const X = arc(from, to, mix(i0, o0, a), mix(i1, o1, a), open),
        Y = arc(from, to, mix(i0, o0, b), mix(i1, o1, b), open);
      return path([...X, ...Y.reverse()]);
    };
    const at = (d, z) => mouth(d, mix(i0, o0, z), mix(i1, o1, z), open),
      rib = (d, w, a = 0, b = 1) =>
        ribbon([
          [...at(d, a), 0.5],
          [...at(d + 1.4, (a + b) / 2), w],
          [...at(d + 2.6, b), w * 0.6]
        ]);
    const D = [...Array(n)].map((_, i) => mix(from, to, (i + 0.5) / n));
    return piece({ P, open: P.map(() => false) }, LQ, {
      lit: near ? [ring(0.36, 0.7)] : [ring(0.5, 0.84)],
      shade: near ? [ring(0.8, 1.3), ring(-0.1, 0.12)] : [ring(-0.1, 0.3)],
      over:
        (light ? F(ring(-0.1, near ? 0.24 : 0.5), AM.c, 0.85 * light) + F(ring(-0.1, 0.1), AM.cl, 0.85 * light) : '') +
        F(D.map(d => rib(d, near ? 1.9 : 1.4)).join(''), LQ.t, 0.8) +
        (near ? F(D.map(d => rib(d + 2.6, 1.2, 0.4, 0.72)).join(''), LQ.cl, 0.9) : ''),
      moon: 3.4,
      warm: 3,
      w: 4.8
    });
  };
  // ---------- what is inside: the far wall lit from below, and the liquid
  let nb = 0;
  const inside = (light, open) => {
    const hole = arc(0, 360, -4, -3, open, 48),
      id = 'utsubo-in' + ++nb,
      low = (k, dx, dy) => path(arc(0, 360, -A0 * k, -B0 * open * k, open, 40).map(p => [p[0] + dx, p[1] + dy]));
    const L = light > 0.1 ? ['#8c3447', '#c9592f', AM.c, AM.cj, AM.cl] : ['#33163c', '#451d41', '#5a2744', '#6d3045', '#8a4340'];
    const lines = [...Array(17)].map((_, i) => {
      const d = 192 + i * 10,
        a = mouth(d, -6, -5, open),
        z = mouth(d, -A0 * 0.4, -B0 * 0.3, open);
      return ribbon([
        [...a, 1.6],
        [(a[0] + z[0]) / 2, (a[1] + z[1]) / 2 + 4, 1.1],
        [...z, 0.3]
      ]);
    });
    return (
      `<clipPath id="${id}"><path d="${path(hole)}"/></clipPath><g clip-path="url(#${id})">` +
      F(path(hole), L[0]) +
      F(low(0.06, 5, 10), L[1]) +
      F(lines.join(''), '#5b1f3c', 0.6) +
      F(low(0.18, 8, 15), L[2]) +
      F(low(0.36, 9, 17), L[3]) +
      F(low(0.6, 8, 17), L[4], 0.9) +
      (light > 0.1
        ? F(
            [
              [494, 214, 3.4],
              [524, 192, 2.6],
              [560, 158, 3.8]
            ]
              .map(q => K.dot(...q))
              .join(''),
            '#ffffff',
            0.9
          )
        : '') +
      '</g>'
    );
  };

  // ---------- the lid, a leaf folded along its keel. keel, edge: lines from the hinge to the tip; back: the part seen beyond the keel.
  // o: M: which side we see, flush: the plum along its edge, light: amber near the hinge (its inside, lit from below)
  const lid = (keel, edge, back, o = {}) => {
    const M = o.M || IV,
      k = even(keel, 14),
      e = even(edge, 14),
      b0 = back.length ? even(back, 14) : [],
      b = b0.map((p, i) => {
        const q = b0[Math.min(i + 1, b0.length - 1)],
          o = b0[Math.max(0, i - 1)],
          d = far(o, q) || 1,
          u = i / b0.length,
          h = (4 * Math.sin(u * 29 + 1) + 1.4 * Math.sin(u * 61)) * Math.sin(PI * u);
        return [p[0] + ((q[1] - o[1]) / d) * h, p[1] - ((q[0] - o[0]) / d) * h];
      }),
      sag = o.sag || 9,
      V = o.M ? M.t : PL.c,
      ns = noise(o.seed || 7);
    // on the near half: s from the hinge to the tip, z from the keel to the edge
    const at = (s, z) => {
      const p = along1(k, s),
        q = along1(e, s),
        h = sag * Math.sin(PI * z) * Math.sin(PI * clamp(s));
      return [mix(p[0], q[0], z) + h * 0.5, mix(p[1], q[1], z) - h];
    };
    const wavy = s => 1 + (0.034 * Math.sin(s * 34 + 1) + 0.02 * Math.sin(s * 57)) * Math.sin(PI * clamp(s * 1.04)),
      N = 13,
      S = [...Array(N)].map((_, i) => 0.03 + (0.8 * (i + 0.4)) / N),
      slant = 0.13;
    const vein = (s, z0 = 0, z1 = 1, lag = 0) =>
      [...Array(11)].map((_, i) => {
        const z = mix(z0, z1, i / 10);
        return at(Math.min(0.995, s + lag + slant * Math.pow(z, 1.2)), z * (z > 0.9 ? wavy(s + slant) : 1));
      });
    const band = (a, z, f = 0, g = 1) => {
      const P = [],
        Q = [];
      for (let i = 0; i <= 24; i++) {
        const t = i / 24,
          s = mix(f, g, t);
        P.push(at(s, call(a, t)));
        Q.push(at(s, call(z, t)));
      }
      return path([...P, ...Q.reverse()]);
    };
    const E = [...Array(60)].map((_, i) => at(i / 59, wavy(i / 59))),
      P = [...(b.length ? b : k), ...E.reverse()],
      fine = (L, w, w1 = 0.3) => ribbon(L.map((p, i) => [...p, mix(w, w1, i / (L.length - 1))]));
    const wedge = S.map(s => path([...vein(s, 0.04, 1), ...vein(s, 0.1, 1, 0.026).reverse()])),
      net = S.slice(0, -1).flatMap((s, i) =>
        [0.3, 0.5, 0.68, 0.84]
          .filter((_, j) => ns(i * 4.7 + j * 9.1) > 0.34)
          .map((z, j) => {
            const d = S[1] - S[0],
              a = z + 0.3 * (ns(i * 3.3 + j * 7.7) - 0.5),
              sl = q => s + slant * Math.pow(q, 1.2);
            return ribbon(
              [0, 0.5, 1].map(t => [
                ...at(sl(a) + d * t, a + 0.06 * Math.sin(t * PI) - 0.1 * t * (i % 2 ? 1 : -0.6)),
                0.8 * (1 - t * 0.5)
              ])
            );
          })
      );
    const blot = S.slice(0, -1).flatMap((s, i) =>
      [0.62, 0.76, 0.88].map((z, j) => {
        const d = S[1] - S[0],
          w = 0.1 + 0.08 * ns(i * 5 + j * 3),
          h = d * (0.24 + 0.2 * ns(i * 2 + j)),
          c = s + d / 2 + slant * Math.pow(z, 1.2);
        return path(
          [...Array(9)].map((_, q) => {
            const a = (q / 9) * 2 * PI;
            return at(Math.min(0.99, c + Math.sin(a) * h), z + Math.cos(a) * w * 0.8);
          })
        );
      })
    );
    const keelLine = fine(k, 3.4, 1.4),
      far_ = b.length ? path([...b, ...[...k].reverse()]) : '';
    const plum = o.M
      ? ''
      : F(
          band(t => 0.72 - 0.1 * Math.sin(t * 9), 1.3),
          PL.cj,
          0.34
        ) +
        F(
          band(t => 0.87 - 0.06 * Math.sin(t * 13), 1.3),
          PL.c,
          0.5
        ) +
        F(blot.join(''), PL.cj, 0.5);
    return piece({ P, open: P.map(() => false) }, M, {
      lit: [band(-0.05, t => 0.3 + 0.1 * Math.sin(t * 11)), ...(o.lit || [])],
      shade: [far_, ...(o.shade || []), band(t => 0.8 - 0.1 * Math.sin(t * 7), 1.3, 0, 0.9)].filter(Boolean),
      bright: o.M ? [] : [band(0.05, t => 0.05 + 0.09 * Math.sin(PI * t), 0.12, 0.62)],
      over:
        (o.M ? F(wedge.join(''), M.co, 0.9) : F(wedge.join(''), M.co, 0.5)) +
        plum +
        (o.light
          ? F(
              band(
                t => 0.0,
                t => 1.1 * (1 - t),
                0,
                0.5
              ),
              AM.co,
              0.5 * o.light
            ) +
            F(
              band(
                t => 0.06,
                t => 0.9 * (1 - t),
                0,
                0.32
              ),
              AM.c,
              0.6 * o.light
            ) +
            F(
              band(
                t => 0.1,
                t => 0.66 * (1 - t),
                0,
                0.16
              ),
              AM.cl,
              0.7 * o.light
            )
          : '') +
        (b.length
          ? F(
              path([
                ...b,
                ...b
                  .map((p, i) => {
                    const q = along1(k, i / (b.length - 1));
                    return [mix(p[0], q[0], 0.34), mix(p[1], q[1], 0.34)];
                  })
                  .reverse()
              ]),
              PL.cj,
              0.34
            ) +
            F(
              S.map(s => {
                const p = along1(k, s),
                  q = along1(b, clamp(s + 0.07));
                return fine([p, [mix(p[0], q[0], 0.5) + 2, mix(p[1], q[1], 0.5) + 1], q], 1.7, 0.6);
              }).join(''),
              PL.c,
              0.7
            )
          : '') +
        F(S.map(s => fine(vein(s, 0, 0.97), o.M ? 1.7 : 2.1, 0.7)).join('') + net.join(''), V, o.M ? 0.75 : 0.85) +
        F(ribbon(k.map((p, i) => [p[0], p[1], mix(5, 2.6, i / (k.length - 1))])), M.t) +
        F(keelLine, o.M ? PL.cl : PL.cj),
      moon: o.moon || 7,
      warm: 5,
      w: 5.8
    });
  };
  // the horns of the rim on both sides of the hinge
  const curl = (f = L => L) => {
    const P = f(CURL.map(q => q.slice(0, 2)));
    return vine(
      P.map((q, i) => [...q, CURL[i][2]]),
      IV,
      { root: 1, grain: 0, w: 4.4, moon: 2.6, warm: 2 }
    );
  };
  const crest = lashes(
    [
      [
        [592, 112, 5.4],
        [618, 88, 4.8],
        [636, 54, 3.2],
        [636, 20, 0.6]
      ],
      [
        [604, 122, 5.4],
        [634, 104, 4.6],
        [658, 74, 3],
        [666, 42, 0.6]
      ]
    ],
    LQ,
    { w: 4.6 }
  );
  const KEEL = [
    [614, 88],
    [598, 54],
    [560, 34],
    [512, 36],
    [468, 60],
    [436, 100],
    [416, 146],
    [410, 190],
    [414, 226],
    [424, 250]
  ];
  const EDGE = [
      [620, 100],
      [594, 116],
      [562, 136],
      [530, 158],
      [502, 184],
      [478, 208],
      [458, 230],
      [444, 244],
      [432, 250],
      [424, 250]
    ],
    BACK = [
      [614, 84],
      [602, 44],
      [562, 18],
      [506, 18],
      [452, 44],
      [412, 88],
      [388, 140],
      [382, 190],
      [396, 230],
      [424, 250]
    ];
  // the drip tip of the leaf: a tendril that hangs and curls
  const CURL = [
    [424, 240, 6],
    [416, 262, 5],
    [398, 284, 4.2],
    [384, 310, 3.6],
    [390, 336, 3],
    [412, 340, 2.6],
    [420, 322, 2.2],
    [406, 314, 1]
  ];
  const turnBy = (L, a, z = 1, dx = 0, dy = 0) => {
    const c = Math.cos(a),
      s = Math.sin(a);
    return L.map(p => {
      const x = (p[0] - HINGE[0]) * z,
        y = p[1] - HINGE[1];
      return [HINGE[0] + x * c - y * s + dx, HINGE[1] + x * s + y * c + dy];
    });
  };
  // the inside of the lid, seen as a thin lip under its edge and lit by what is below
  const lip = (edge, h, light) => {
    const e = even(edge, 8),
      n = e.length - 1,
      d = z => e.map((p, i) => [p[0] + 2 * z, p[1] + h * z * Math.sin(PI * Math.pow(i / n, 0.8))]),
      D = [...e, ...d(1).reverse()];
    return piece({ P: D, open: D.map(() => false) }, LQ, {
      lit: light ? [path(D)] : [],
      over: light ? F(path([...d(0.4), ...d(1).reverse()]), AM.c, 0.9 * light) : '',
      w: 4.2,
      moon: 0,
      warm: 0
    });
  };

  const head = mood => {
    if (mood === 'shout') {
      // thrown back, we see its inside: plum, lit from below by all the light that comes out
      const open = 1.42,
        keel = [
          [612, 96],
          [596, 44],
          [578, -18],
          [570, -84],
          [580, -148],
          [612, -206],
          [658, -240]
        ],
        left = [
          [602, 104],
          [548, 62],
          [500, 4],
          [486, -66],
          [506, -136],
          [562, -198],
          [658, -240]
        ],
        right = [
          [624, 100],
          [650, 44],
          [664, -24],
          [664, -92],
          [654, -152],
          [648, -206],
          [658, -240]
        ];
      const L = lid(keel, left, [], { M: PL, light: 1, sag: 4, moon: 7, seed: 3 }),
        R = lid(keel, right, [], { M: MAT.PD, light: 0.8, sag: -4, moon: 0, seed: 5 });
      return (
        R +
        L +
        crest +
        rim(182, 358, 0, 1, open) +
        inside(1, open) +
        pitcher(1.3) +
        rim(-4, 184, 1, 1, open) +
        drop(424, 176, 7) +
        drop(400, 128, 4.6) +
        drop(446, 98, 5.6) +
        drop(428, 52, 3.4)
      );
    }
    if (mood === 'hurt') {
      // knocked askew, fallen on our side; the light almost out, the liquid runs over the rim
      const T = L => turnBy(L, -0.3, 0.95, 6, 10),
        run = (x, y, l, w) =>
          piece(
            [
              [x - w, y, 1],
              [x - w * 0.8, y + l * 0.5],
              [x - w * 1.15, y + l * 0.84],
              [x, y + l],
              [x + w * 1.15, y + l * 0.84],
              [x + w * 0.8, y + l * 0.5],
              [x + w, y, 1]
            ],
            AM,
            {
              shade: [
                [
                  [x + w * 0.2, y, 1],
                  [x + w * 0.2, y + l + 4, 1],
                  [x + 3 * w, y + l, 1],
                  [x + 3 * w, y, 1]
                ]
              ],
              lit: [
                [
                  [x - 2 * w, y, 1],
                  [x - w * 0.4, y, 1],
                  [x - w * 0.4, y + l * 0.9, 1],
                  [x - 2 * w, y + l, 1]
                ]
              ],
              moon: 0,
              warm: 0,
              w: 3.6
            }
          );
      return (
        crest +
        rim(182, 358, 0, 0.15, 1) +
        inside(0.04, 1) +
        pitcher(0.2) +
        rim(-4, 184, 1, 0.1, 1) +
        run(500, 238, 62, 5) +
        run(528, 230, 36, 3.6) +
        run(560, 206, 28, 3) +
        lip(T(EDGE), 8, 0.2) +
        curl(T) +
        lid(T(KEEL), T(EDGE), T(BACK), { seed: 7 })
      );
    }
    if (mood === 'closed') {
      const down = L =>
        L.map((p, i) => [p[0] + 18 * Math.sin((PI * i) / (L.length - 1)), p[1] + 42 * Math.sin(PI * clamp((i / (L.length - 1)) * 1.05))]);
      return (
        crest +
        rim(182, 358, 0, 0, 1) +
        F(path(arc(0, 360, -4, -3, 1, 48)), PL.cn) +
        pitcher(0.1) +
        rim(-4, 184, 1, 0, 1) +
        curl(L => L.map(p => [p[0] + 2, p[1] + 8])) +
        lid(down(KEEL), down(EDGE), down(BACK), { seed: 7 })
      );
    }
    return (
      crest +
      rim(182, 358, 0, 0.9, 1) +
      inside(0.9, 1) +
      pitcher(1) +
      rim(-4, 184, 1, 0.9, 1) +
      lip(EDGE, 11, 1) +
      curl() +
      lid(KEEL, EDGE, BACK, { seed: 7 })
    );
  };

  // ---------- the mane: stalks of sundew. Hairs near the end of each, a small drop on every one, a large drop at the tip
  const stalk = (P, w, o = {}) => {
    const n = P.length - 1,
      Q = P.map((p, i) => [p[0], p[1], Math.max(1.3, w * mix(1, 0.3, i / n))]),
      A = along(Q),
      q = rnd((o.seed || 1) * 7 + 2),
      hairs = [],
      beads = [],
      N = o.hairs || 10;
    for (let i = 0; i < N; i++)
      for (const k of [-1, 1]) {
        const t = mix(o.from || 0.56, 0.98, (i + 0.3 + q() * 0.7) / N),
          a = A.at(t, 0),
          b = A.at(Math.min(1, t + 0.02), 0),
          d = far(a, b) || 1,
          x = (b[0] - a[0]) / d,
          y = (b[1] - a[1]) / d,
          h = (8 + 17 * Math.sin((PI * (i + 0.6)) / N)) * (0.6 + 0.6 * q()),
          e = [a[0] - y * k * h + x * h * 0.6, a[1] + x * k * h + y * h * 0.6];
        hairs.push([
          [...a, 1.6],
          [a[0] - y * k * h * 0.55 + x * h * 0.12, a[1] + x * k * h * 0.55 + y * h * 0.12, 1.1],
          [...e, 0.6]
        ]);
        beads.push(drop(...e, 2.4 + q() * 1.2, { halo: 0, w: 1.2 }));
      }
    const e = A.at(1, 0);
    return (
      lashes(hairs, PL, { w: 2.2 }) +
      vine(Q, o.M || JA, { root: 1, grain: 1, w: 3.8, moon: 2.6, warm: 2, fine: 0.7, seed: o.seed }) +
      beads.join('') +
      drop(...e, o.r || 12, { w: 2.6 })
    );
  };
  // a stalk that leaves the line of its chain: by dx, dy at its tip; k: its length
  const near = (P, dx, dy, k = 1) =>
    P.map((p, i) => {
      const t = i / (P.length - 1);
      return [P[0][0] + (p[0] - P[0][0]) * mix(1, k, t) + dx * t * t, P[0][1] + (p[1] - P[0][1]) * mix(1, k, t) + dy * t * t];
    });
  const mane = () => ({
    maneA:
      stalk(near(PTS.maneA, -128, -66, 0.84), 5.6, { seed: 1, r: 10, M: JD }) +
      stalk(near(PTS.maneA, 30, 64), 6.4, { seed: 2, r: 12 }) +
      stalk(near(PTS.maneA, -34, -14, 0.96), 7, { seed: 3, r: 14 }),
    maneB:
      stalk(near(PTS.maneB, 74, -58, 0.92), 5.6, { seed: 4, r: 11, M: JD }) +
      stalk(near(PTS.maneB, -66, 30, 0.88), 5.6, { seed: 5, r: 9 }) +
      stalk(near(PTS.maneB, 12, 16), 7.2, { seed: 6, r: 15 }),
    maneC:
      stalk(near(PTS.maneC, 70, -40, 0.96), 5.8, { seed: 7, r: 11, M: JD }) +
      stalk(near(PTS.maneC, -6, 24), 7, { seed: 8, r: 14 }) +
      stalk(near(PTS.maneC, -64, -70, 0.8), 5.2, { seed: 9, r: 8 }),
    maneD: stalk(near(PTS.maneD, 52, -72, 0.84), 5.4, { seed: 10, r: 10, M: JD }) + stalk(near(PTS.maneD, 0, 0), 6.6, { seed: 11, r: 12 })
  });
  return { head, mane };
};
Object.assign(module.exports, { PTS, HINGE });
// a look at the four of them: node utsubo-head.js [art]
if (require.main === module)
  (async () => {
    const { shoot } = await import('./samurai-shot.mjs'),
      art = process.argv.includes('art'),
      K = require(art ? './utsubo-art-kit.js' : './utsubo-kit.js'),
      H = module.exports(K),
      m = H.mane(),
      k = 1.1;
    const four = ['calm', 'shout', 'hurt', 'closed']
      .map(
        (n, i) =>
          `<g transform="translate(${[0, 640, 960, 1280][i]} 0)">${i ? '' : m.maneA + m.maneB + m.maneC + m.maneD}${H.head(n)}</g>`
      )
      .join('');
    await shoot([
      {
        svg: (K.defs ? `<defs>${K.defs()}</defs>` : '') + four,
        w: 1640 * k,
        h: 880 * k,
        box: '320 -280 1640 880',
        bg: '#4a4a8c',
        out: `utsubo/heads${art ? '-art' : ''}.jpg`
      }
    ]);
    process.exit(0);
  })();
