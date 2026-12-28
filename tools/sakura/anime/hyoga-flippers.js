// Hyōga's arms: two flippers, true wings, long and stiff, that bend at the elbow and at the wrist. S: the far one, that holds the pole; we
// see its inside, pale, with a black leading edge. N: the near one, we see its outside: small scale-like feathers in rows, a white
// trailing edge. The end of a flipper folds over what it holds: no fingers. grip and fist: folded; open, rest: the whole blade of the wing.
module.exports = K => {
  const { I, M, F, mix, clamp, path, flat, stroke, piece, frame, limb, tufts, plumes } = K,
    PI = Math.PI;
  const { COAT, COATF, UNDER, IVORY } = M;
  const NEAR = { ...COAT },
    PAL = [COAT.cj, COAT.c, COAT.co, COAT.cn];

  // what a flipper is covered with, on a frame g(u, k): u along it, k across (0 its leading edge, 1 its trailing edge)
  const outer = (g, u0, u1, seed, o = {}) =>
    plumes((u, v) => g(u, mix(-0.04, 0.9, v)), {
      u0,
      u1,
      rows: Math.round((u1 - u0) / (o.row || 19)),
      cols: 5,
      pal: PAL,
      long: 2.1,
      size: 0.6,
      arc: 3,
      sheen: v => (v < 0.6 ? 2.2 : 1.2),
      op: 0.5,
      seed,
      wild: 0.2,
      tone: (v, u) => {
        const z = v + 0.1 * Math.sin(u * 9 + seed);
        return z < 0.3 ? 0 : z < 0.62 ? 1 : z < 0.86 ? 2 : 3;
      }
    }) +
    F(edge(g, u0 - 20, u1 + 30, 0.86, 1.1), IVORY.co) +
    F(edge(g, u0 - 20, u1 + 30, 0.91, 0.965), IVORY.c);
  const edge = (g, u0, u1, a, b, n = 12) => {
    const P = [],
      Q = [];
    for (let i = 0; i <= n; i++) {
      const u = mix(u0, u1, i / n);
      P.push(g(u, a));
      Q.push(g(u, b));
    }
    return path(P.concat(Q.reverse()));
  };
  // the inside: pale, its coverts in long steps, the black leading edge
  const inner = (g, u0, u1, seed) => {
    const lead = tufts([g(u0 - 30, 0.27), g(mix(u0, u1, 0.5), 0.25), g(u1 + 30, 0.27)], {
      long: -15,
      gap: 27,
      lean: 0.85,
      seed,
      wild: 0.4
    });
    return (
      F(edge(g, u0 - 30, u1 + 30, 0.3, 0.56), UNDER.cj) +
      F(edge(g, u0 - 30, u1 + 30, 0.74, 1.1), UNDER.co) +
      F(
        [
          [0.44, 0.1, 0.8],
          [0.6, 0.3, 1],
          [0.76, 0.05, 0.7]
        ]
          .map(([k, a, b]) =>
            stroke(
              [a, (a + b) / 2, b].map(t => g(mix(u0, u1, t), k + 0.02 * Math.sin(t * 5))),
              3.2,
              { a: 0.1, b: 0.1 }
            )
          )
          .join(''),
        UNDER.cn,
        0.75
      ) +
      F(flat([...lead, [...g(u1 + 40, -0.2), 1], [...g(u0 - 40, -0.2), 1]]), COATF.c) +
      F(edge(g, u0 - 30, u1 + 30, 0.02, 0.1), COATF.cj) +
      F(I.trait([g(u0 - 20, 0.2), g((u0 + u1) / 2, 0.185), g(u1 + 20, 0.2)], 3, { a: 0.3, b: 0.3 }), COATF.cn)
    );
  };

  const skin = s => ({ over: s, skin: s }); // what covers a piece, whatever the art it is drawn in
  const upper = ([A, B], near) => {
    const l = K.far(A, B),
      f = limb(
        A,
        B,
        near
          ? {
              ra: 50,
              rb: 50,
              a: 2,
              front: [
                [0, -50],
                [60, -55],
                [120, -52],
                [l, -50]
              ],
              back: [
                [0, 50],
                [60, 56],
                [120, 53],
                [l, 50]
              ]
            }
          : {
              ra: 52,
              rb: 48,
              a: 2,
              front: [
                [0, -52],
                [70, -52],
                [130, -49],
                [l, -48]
              ],
              back: [
                [0, 52],
                [70, 52],
                [130, 49],
                [l, 48]
              ]
            }
      );
    return near
      ? piece(f.O, NEAR, { ...skin(outer((u, k) => f.at(u, k), -50, l + 44, 3)), moon: 8, warm: 3.4, w: 6 })
      : piece(f.O, UNDER, { over: inner((u, k) => f.at(u, k), -40, l + 40, 4), moon: 8, warm: 2.6, w: 5.6 });
  };
  const fore = ([, A, B], near) => {
    const l = K.far(A, B),
      r = near ? 50 : 48,
      e = near ? 46 : 43,
      f = limb(A, B, {
        ra: r,
        rb: e,
        a: 2,
        b: 0,
        front: [
          [0, -r],
          [60, -r - 2],
          [130, -r + 1],
          [l, -e]
        ],
        back: [
          [0, r],
          [50, r + 5],
          [120, r + 1],
          [l, e]
        ]
      });
    return near
      ? piece(f.O, NEAR, { ...skin(outer((u, k) => f.at(u, k), -44, l + 40, 7, { row: 18 })), moon: 8, warm: 3.4, w: 6 })
      : piece(f.O, UNDER, { over: inner((u, k) => f.at(u, k), -40, l + 40, 8), moon: 8, warm: 2.6, w: 5.6 });
  };

  // ---------- the ends. h(u, v): u from the wrist to the tip, v across (- its leading edge). pose: open, rest: the blade; fold: over
  // itself
  const hand = ([, A, B], near) => {
    const f = frame(A, B),
      h = (u, v) => f(f.len + u, v),
      H = L => L.map(p => [...h(p[0], p[1]), ...p.slice(2)]),
      r = near ? 46 : 43,
      p = {};
    // the blade: its two edges along u, as a function, for what covers it
    // stiff and straight in front, the end swept back; bow: how much the whole of it bends
    const blade = (bow, len) => {
      const lead = [
          [-34, -r * 0.96],
          [0, -r],
          [70, -r + 1],
          [132, -r + 6],
          [174, -r + 17],
          [len - 12, -9],
          [len, 5]
        ],
        trail = [
          [-34, r * 0.96],
          [0, r],
          [70, r - 2],
          [132, r - 8],
          [174, r - 16],
          [len - 12, 15],
          [len, 5]
        ];
      const at = E => u => {
          if (u <= E[0][0]) return E[0][1];
          for (let i = 1; i < E.length; i++)
            if (u <= E[i][0]) return mix(E[i - 1][1], E[i][1], (u - E[i - 1][0]) / (E[i][0] - E[i - 1][0]));
          return E[E.length - 1][1];
        },
        a = at(lead),
        b = at(trail),
        sag = u => bow * Math.pow(clamp(u / len), 2);
      const L = H([
        [-16, -r, 2],
        [-r * 0.8, -r * 0.5, 2],
        [-r * 0.8, r * 0.5, 2],
        [-16, r, 2],
        [0, r, 0],
        ...trail.slice(2, 6).map(([u, v]) => [u, v + sag(u)]),
        [len, 5 + bow],
        ...lead
          .slice(2, 6)
          .reverse()
          .map(([u, v]) => [u, v + sag(u)]),
        [0, -r, 0]
      ]);
      return { L, g: (u, k) => h(u, mix(a(u), b(u), k) + sag(u)) };
    };
    const open = (bow, len) => {
      const { L, g } = blade(bow, len);
      return near
        ? piece(L, NEAR, { ...skin(outer(g, -30, len + 6, 9, { row: 17 })), moon: 8, warm: 3.4, w: 6 })
        : piece(L, UNDER, {
            grid: { f: g, u0: -40, u1: len + 20, du: 44, cols: 4 },
            over:
              inner(g, -30, len - 26, 11) +
              F(
                flat([
                  ...tufts([g(len - 74, -0.1), g(len - 62, 0.5), g(len - 78, 1.1)], { long: -16, gap: 19, lean: 0.1, seed: 5 }),
                  [...h(len + 40, 60), 1],
                  [...h(len + 40, -60), 1]
                ]),
                COATF.c
              ),
            moon: 8,
            warm: 2.6,
            w: 5.6
          });
    };
    p.open = open(near ? -5 : 6, 214);
    if (near) p.rest = open(-16, 206);
    // folded: the palm of the wing, its bend at the far end, and the tip laid back over what it holds
    const back = [
      [-16, -r, 2],
      [-r * 0.8, -r * 0.5, 2],
      [-r * 0.8, r * 0.5, 2],
      [-16, r, 2],
      [0, r],
      [44, r + 4],
      [84, r - 2],
      [106, r - 18],
      [114, 0],
      [106, -r + 14],
      [84, -r - 2],
      [44, -r - 5],
      [0, -r]
    ];
    const flap = near
      ? [
          [112, -30, 1],
          [90, -44],
          [52, -42],
          [18, -26],
          [-6, -2],
          [-14, 14, 1],
          [8, 26],
          [42, 36],
          [84, 38],
          [108, 26, 1],
          [116, 0]
        ]
      : [
          [112, -30, 1],
          [92, -46],
          [56, -48],
          [22, -34],
          [-6, -8],
          [-20, 14, 1],
          [6, 24],
          [40, 36],
          [84, 42],
          [108, 30, 1],
          [116, 0]
        ];
    const fold = tight => {
      const z = tight ? 0.9 : 1,
        G = H(flap.map(q => [q[0] * z, q[1] * z, q[2]])),
        base = near
          ? outer((u, k) => h(u, mix(-r - 4, r + 4, k)), -30, 90, 13, { row: 18 })
          : inner((u, k) => h(u, mix(-r - 4, r + 4, k)), -30, 120, 12);
      const over = plumes((u, v) => h(u * z, mix(-50, 44, v) * z), {
        u0: 118,
        u1: -34,
        rows: 8,
        cols: 4,
        pal: PAL,
        long: 2.1,
        size: 0.62,
        arc: 3,
        sheen: 2,
        op: 0.55,
        seed: 15,
        wild: 0.2,
        tone: (v, u) => (v + u * 0.35 < 0.42 ? 0 : v + u * 0.3 < 0.8 ? 1 : 2)
      });
      return (
        piece(H(back.map(q => [q[0] * (q[0] > 0 ? z : 1), q[1], q[2]])), near ? NEAR : UNDER, {
          skin: near ? base : '',
          over:
            base +
            F(
              flat(
                H([
                  [120, -60, 1],
                  [60, -60],
                  [4, -34],
                  [-34, 16, 1],
                  [0, 44],
                  [60, 60],
                  [120, 60, 1]
                ])
              ),
              near ? COAT.cn : UNDER.cn,
              0.7
            ),
          moon: 7,
          warm: 3,
          w: 6
        }) +
        piece(G, NEAR, {
          skin: over,
          over:
            over +
            F(
              stroke(
                H(
                  [
                    [108, -30],
                    [100, 0],
                    [106, 28]
                  ].map(q => [q[0] * z, q[1] * z])
                ),
                4,
                { a: 0.3, b: 0.3 }
              ),
              COAT.cn
            ) +
            F(
              stroke(
                H(
                  [
                    [-16, 15],
                    [30, 33],
                    [84, 39]
                  ].map(q => [q[0] * z, q[1] * z - 3])
                ),
                5,
                { a: 0.3, b: 0.2 }
              ),
              IVORY.c
            ),
          moon: 6,
          warm: 2.6,
          w: 5.6
        })
      );
    };
    p.grip = fold(0);
    p.fist = fold(1);
    return p;
  };
  return { upper, fore, hand };
};
