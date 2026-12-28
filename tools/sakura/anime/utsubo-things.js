// What Utsubo holds and leaves behind her.
//   weapon(): the first, stiff part of her whip, in the frame of the hand it grows from (origin: the hand, x+ to the tip, TIP).
//   chain(): the rest, laid by the game along a rope hung from TIP (../duel/fight/chain.js, as Kage's chain): link, one segment of vine,
//     the next one 27 further, over it; side, the same with a thorn; weight, the end: a trap still in the bud, its lashes crossed.
//   extra(): a trap open on the ground, the same one shut, a thorned seed, a strange pale flower: { name: { w, h, x, y, svg } }, x and y
//     from where each stands (trap, trapShut: the middle of its foot; seed, flower: its centre).
const PI = Math.PI,
  TIP = [300, 6];
module.exports = K => {
  const { MAT, F, mix, line, path, ribbon, piece, along, vine, leaf, lashes, drop, rnd, dot, far } = K,
    { JA, JD, PL, PD, IV, BK, TH, AM, LQ, WH } = MAT;
  const box = (x, y, w, h, svg) => ({ w, h, x, y, svg: `<g transform="translate(${-x} ${-y})">${svg}</g>` });
  // a thorn on a line: at t, on the side k, h long, turned back towards the root
  const thorn = (A, t, k, h) => {
    const q = A.at(t, k * 0.5),
      e = A.at(t, k),
      a = A.at(Math.max(0, t - 0.02), 0),
      b = A.at(Math.min(1, t + 0.02), 0),
      d = far(a, b) || 1,
      x = (b[0] - a[0]) / d,
      y = (b[1] - a[1]) / d,
      nx = -y * k,
      ny = x * k;
    return [
      [...q, h * 0.26],
      [e[0] + nx * h * 0.45 - x * h * 0.06, e[1] + ny * h * 0.45 - y * h * 0.06, h * 0.15],
      [e[0] + nx * h - x * h * 0.42, e[1] + ny * h - y * h * 0.42, 0.5]
    ];
  };
  const weapon = () => {
    const P = [
        [-46, 8, 5],
        [-16, 2, 9],
        [36, -8, 11],
        [100, -13, 10.8],
        [170, -5, 10],
        [236, 6, 9],
        [TIP[0], TIP[1], 8]
      ],
      A = along(P),
      T = [0.24, 0.35, 0.46, 0.57, 0.68, 0.79, 0.9].map((t, i) => thorn(A, t, i % 2 ? 1 : -1, 27 - i));
    // a second, thinner stem turns round the first
    const wind = [...Array(4)].map((_, j) =>
      [...Array(7)].map((_, i) => {
        const s = i / 6;
        return [...A.at(0.16 + j * 0.2 + s * 0.12, mix(-1.15, 1.15, s)), 3.6 * Math.sin(PI * (s * 0.8 + 0.1)) + 0.8];
      })
    );
    const bud = leaf(
      [
        [92, -24, 4],
        [110, -46, 11],
        [140, -58, 10],
        [168, -56, 0.5]
      ],
      JA,
      PL,
      { veins: 4, rib: 2, w: 3.8, moon: 3, warm: 2 }
    );
    return box(
      -60,
      -76,
      376,
      122,
      lashes(T, TH, { w: 4 }) +
        vine(P, WH, { grain: 3, w: 4.8, moon: 5, warm: 3.6, end: 1, fine: 1 }) +
        wind.map(L => vine(L, JA, { grain: 0, w: 3.4, moon: 2.4, warm: 0, fine: 1 })).join('') +
        bud
    );
  };
  const chain = () => {
    const P = [
        [-21, 0, 5.4],
        [-8, -1.2, 6.6],
        [8, 1.2, 6.6],
        [21, 0, 5.4]
      ],
      stem = vine(P, WH, { root: 1, end: 1, grain: 1, w: 3.6, moon: 3, warm: 2, fine: 1, gw: 1.2 });
    const turn = vine(
      [
        [-9, -7.6, 1.4],
        [-3, -2, 2.6],
        [2, 4, 2.6],
        [7, 7.8, 1.4]
      ],
      JA,
      { grain: 0, w: 2.8, moon: 1.6, warm: 0 }
    );
    // the bud: two lobes shut on one another, a seam of light between them, crossed lashes, a neck that joins the vine
    const neck = vine(
      [
        [-20, 0, 6.6],
        [-4, 0, 7],
        [14, 0, 10]
      ],
      WH,
      { root: 1, end: 1, grain: 1, w: 3.8, moon: 3, warm: 2, fine: 1 }
    );
    const lobe = k => {
      const X = [
        [4, 0, 1],
        [18, -17 * k],
        [48, -25 * k],
        [78, -19 * k],
        [100, -6 * k],
        [108, 1 * k, 1],
        [78, 3 * k],
        [40, 3 * k]
      ];
      return piece(X, k > 0 ? JA : JD, {
        lit:
          k > 0
            ? [
                [
                  [4, -8, 1],
                  [40, -14],
                  [84, -12, 1],
                  [84, -40, 1],
                  [4, -40, 1]
                ]
              ]
            : [],
        shade:
          k > 0
            ? [
                [
                  [4, -2, 1],
                  [50, -6],
                  [106, -2, 1],
                  [106, 10, 1],
                  [4, 10, 1]
                ]
              ]
            : [
                [
                  [4, 14, 1],
                  [50, 15],
                  [100, 8, 1],
                  [100, 40, 1],
                  [4, 40, 1]
                ]
              ],
        over: F(
          [0, 1, 2, 3, 4]
            .map(i =>
              ribbon([
                [14 + i * 14, -3 * k, 1.4],
                [24 + i * 14, -12 * k, 1.2],
                [36 + i * 14, -24 * k, 0.6]
              ])
            )
            .join(''),
          JA.cl,
          0.8
        ),
        moon: 4,
        warm: 3,
        w: 4.4
      });
    };
    const seam =
      F(
        ribbon([
          [14, 1, 2],
          [54, 1, 5.6],
          [102, 0, 1.6]
        ]),
        AM.t
      ) +
      F(
        ribbon([
          [18, 1, 0.8],
          [54, 1, 3.8],
          [98, 0, 0.6]
        ]),
        AM.c
      ) +
      F(
        ribbon([
          [30, 0, 0.4],
          [54, 0, 1.6],
          [82, 0, 0.4]
        ]),
        AM.cl
      );
    const cross = [...Array(6)].map((_, i) => {
        const x = 26 + i * 13.4,
          k = i % 2 ? 1 : -1,
          l = 26 + 8 * Math.sin((PI * i) / 5);
        return [
          [x, 5 * k, 2.8],
          [x + 7, -8 * k, 2.2],
          [x + 24, -l * k, 0.5]
        ];
      }),
      tip = [
        [
          [98, -3, 2.8],
          [112, -8, 2],
          [126, -19, 0.5]
        ],
        [
          [100, 0, 2.8],
          [116, 1, 2],
          [130, -2, 0.5]
        ],
        [
          [98, 4, 2.8],
          [112, 10, 2],
          [124, 20, 0.5]
        ]
      ];
    return {
      link: box(-22, -17, 44, 34, stem + turn),
      side: box(-22, -23, 44, 40, lashes([thorn(along(P), 0.5, -1, 14)], TH, { w: 3 }) + stem),
      weight: box(-20, -45, 154, 90, neck + lobe(-1) + lobe(1) + seam + lashes([...cross, ...tip], TH, { w: 3.2 }))
    };
  };

  // ---------- a trap. hinge, edge: lines from one end of the lobe to the other
  const lobe = (hinge, edge, o) => {
    const one = q => [q[0], q[1], 1],
      h = line(hinge.map(one), 10),
      e = line(edge.map(one), 10),
      N = o.n;
    const at = (s, z) => {
      const a = h[Math.round(s * (h.length - 1))],
        b = e[Math.round(s * (e.length - 1))];
      return [mix(a[0], b[0], z), mix(a[1], b[1], z) - o.puff * Math.sin(PI * z) * Math.sin(PI * s)];
    };
    const row = (z, s0 = 0, s1 = 1) => [...Array(31)].map((_, i) => at(mix(s0, s1, i / 30), z)),
      band = (a, b, s0, s1) => path([...row(a, s0, s1), ...row(b, s0, s1).reverse()]),
      P = [...h, ...e.reverse()].map(q => [q[0], q[1]]);
    e.reverse();
    const teeth = [...Array(N)].map((_, i) => {
      const s = (i + 0.5) / N,
        a = at(s, 0.97),
        [ux, uy] = o.dir(s),
        l = o.len * (0.62 + 0.38 * Math.sin(PI * s)) * (uy > 0 ? 0.42 : 1);
      return [
        [...a, 4.2],
        [a[0] + ux * l * 0.5 + uy * l * 0.06, a[1] + uy * l * 0.5 - ux * l * 0.06, 3.2],
        [a[0] + ux * l - uy * l * 0.16, a[1] + uy * l + ux * l * 0.16, 0.6]
      ];
    });
    const ribs = [...Array(9)].map((_, i) => {
      const s = 0.1 + i * 0.1;
      return ribbon([...Array(8)].map((_, j) => [...at(s + ((s - 0.5) * 0.12 * j) / 7, (j / 7) * 0.84), mix(2, 0.7, j / 7)]));
    });
    return (
      lashes(teeth, TH, { w: 4.4 }) +
      piece({ P, open: P.map(() => false) }, o.M, {
        lit: o.bright === 0 ? [] : [band(0.42, 0.8, 0.1, 0.66)],
        shade: [band(-0.1, 0.22), band(0.3, 1.1, 0.8, 1)],
        deep: [band(-0.1, 0.1)],
        over: F(ribs.join(''), o.M.cn, 0.7) + F(band(0.88, 1.2), JA.c) + F(band(0.88, 0.93), JA.t, 0.7),
        moon: 6,
        warm: 5,
        w: 5.6
      })
    );
  };
  const fan = (a, b) => s => {
      const t = (mix(a, b, s) * PI) / 180;
      return [Math.cos(t), Math.sin(t)];
    },
    mirror = L => L.map(q => [-q[0], ...q.slice(1)]);
  const trap = () => {
    // open as a book is, its spine going away from us: two lobes lying back, one to the left, one to the right, amber in the fold
    const HINGE = [
        [4, 2],
        [0, -26],
        [-2, -54],
        [-2, -80]
      ],
      EDGE = [
        [4, 2],
        [-74, 12],
        [-162, -22],
        [-208, -86],
        [-184, -150],
        [-108, -164],
        [-44, -126],
        [-2, -80]
      ];
    const half = near => {
      const f = near ? L => L : mirror,
        M = near ? PL : PD,
        dir = near
          ? fan(96, 296)
          : s => {
              const [x, y] = fan(96, 296)(s);
              return [-x, y];
            };
      // under it, the outside of the lobe: a lip of jade, on the ground side
      const under = piece(
        f([
          [0, 8, 1],
          [-80, 26],
          [-178, -12],
          [-222, -86, 1],
          [-196, -90],
          [-160, -34],
          [-80, 4]
        ]).map(q => [q[0], q[1], q[2] || 0]),
        near ? JA : JD,
        {
          shade: [
            f([
              [0, 4, 1],
              [-80, 16],
              [-176, -20],
              [-230, -90, 1],
              [-240, 30, 1],
              [0, 40, 1]
            ])
          ],
          w: 5,
          moon: 3,
          warm: 4
        }
      );
      return (
        under +
        lobe(
          f(HINGE),
          f(EDGE.map(([x, y], i) => (near || !i || i === 7 ? [x, y] : [x * 0.96 - 3 * (i % 2), y * (i > 3 ? 0.9 : 0.96) + 4 * (i % 2)]))),
          { M, len: 58, n: 13, puff: 9, dir, bright: near ? 1 : 0 }
        )
      );
    };
    const hairs = [
      [-92, -66],
      [-124, -92],
      [-70, -102]
    ].flatMap(([x, y]) => [
      [
        [x, y + 14, 2.8],
        [x + 4, y - 10, 2.2],
        [x - 3, y - 36, 0.6]
      ],
      [
        [-x, y + 14, 2.8],
        [-x - 4, y - 10, 2.2],
        [-x + 3, y - 36, 0.6]
      ]
    ]);
    const dew = [
      [-60, -36, 8],
      [-112, -36, 6],
      [-150, -78, 8],
      [-126, -124, 6],
      [-60, -80, 5],
      [66, -30, 7],
      [122, -52, 9],
      [160, -96, 6],
      [104, -128, 7],
      [58, -84, 6]
    ]
      .map(q => drop(...q, { halo: q[2] > 8 ? 1 : 0 }))
      .join('');
    const pool = piece(
      [
        [0, 4, 1],
        [-20, -18],
        [-17, -48],
        [-2, -80, 1],
        [15, -48],
        [21, -18]
      ],
      AM,
      {
        lit: [
          [
            [-6, -6, 1],
            [-10, -40],
            [0, -70, 1],
            [6, -40]
          ]
        ],
        shade: [
          [
            [6, 8, 1],
            [12, -20],
            [4, -84, 1],
            [30, -60, 1],
            [34, 0, 1]
          ]
        ],
        w: 4.4,
        moon: 0,
        warm: 0
      }
    );
    const roots = lashes(
      [
        [
          [-60, 10, 10],
          [-150, 18, 7],
          [-240, 22, 0.8]
        ],
        [
          [60, 10, 10],
          [150, 18, 7],
          [240, 22, 0.8]
        ],
        [
          [-10, 10, 9],
          [-46, 20, 6],
          [-92, 24, 0.8]
        ],
        [
          [14, 10, 9],
          [50, 20, 6],
          [88, 24, 0.8]
        ]
      ],
      BK,
      { w: 4.6 }
    );
    return box(-260, -226, 520, 260, roots + half(0) + half(1) + pool + lashes(hairs, TH, { w: 3 }) + dew);
  };
  const trapShut = () => {
    // both lobes shut on what they caught: a tall bud, plum along the seam where the light comes out, lashes crossed as fingers are
    const side = k => {
      const X = L => L.map(q => [q[0] * k, ...q.slice(1)]),
        near = k > 0,
        M = near ? JA : JD,
        O = X([
          [0, 6, 1],
          [-48, 0],
          [-112, -54],
          [-146, -138],
          [-132, -222],
          [-82, -290],
          [-8, -344, 1],
          [10, -250],
          [14, -150],
          [8, -40]
        ]);
      const wide = t => 142 * Math.pow(Math.sin(PI * mix(0.1, 0.93, t)), 0.75),
        rib = i => {
          const t = (i + 0.5) / 10,
            y = mix(-6, -300, t),
            w = wide(t);
          return ribbon(
            line(
              X([
                [2, y + 22, 1],
                [-w * 0.4, y + 14, 1],
                [-w * 0.78, y - 8, 1],
                [-w * 0.98, y - 44, 1]
              ])
            ).map((q, j, L) => [q[0], q[1], mix(2.3, 0.7, j / L.length)])
          );
        };
      const twig = i => {
        const t = (i + 0.5) / 10,
          y = mix(-6, -300, t),
          w = wide(t);
        return [0.3, 0.55, 0.76]
          .map(z =>
            ribbon(
              X([
                [-w * z, y + 14 - 26 * z * z, 1.2],
                [-w * (z + 0.06), y - 2 - 30 * z, 1],
                [-w * (z + 0.16), y - 20 - 30 * z, 0.4]
              ])
            )
          )
          .join('');
      };
      const flush = (a, op) =>
        F(
          path(
            line(
              X([
                [8, 10, 1],
                [-a, -40, 1],
                [-a * 1.5, -150, 1],
                [-a, -260, 1],
                [-4, -346, 1]
              ])
            ).concat(
              X([
                [40, -346],
                [40, 10]
              ])
            )
          ),
          PL.c,
          op
        );
      return piece(O, M, {
        lit: near
          ? [
              [
                [-20, 4, 1],
                [-80, -50],
                [-104, -150],
                [-60, -290, 1],
                [-190, -260, 1],
                [-200, -20, 1]
              ]
            ]
          : [
              [
                [20, -40, 1],
                [56, -130],
                [40, -250, 1],
                [10, -300, 1],
                [0, -40, 1]
              ]
            ],
        shade: near
          ? [
              [
                [-150, -80, 1],
                [-84, -20],
                [0, -20, 1],
                [10, 20, 1],
                [-160, 20, 1]
              ]
            ]
          : [
              [
                [60, 20, 1],
                [104, -80],
                [98, -200],
                [46, -310, 1],
                [190, -300, 1],
                [190, 20, 1]
              ]
            ],
        deep: near
          ? []
          : [
              [
                [80, 20, 1],
                [126, -80],
                [116, -210],
                [70, -290, 1],
                [200, -300, 1],
                [200, 20, 1]
              ]
            ],
        over:
          flush(62, 0.62) +
          flush(36, 0.8) +
          F([...Array(10)].map((_, i) => rib(i)).join(''), M.cl, 0.75) +
          F([...Array(10)].map((_, i) => twig(i)).join(''), M.cj, 0.7),
        moon: 7,
        warm: 6,
        w: 6
      });
    };
    const cross = [...Array(13)].map((_, i) => {
      const y = -34 - i * 22,
        z = i % 2 ? 1 : -1,
        l = 26 + 24 * Math.sin((PI * i) / 12);
      return [
        [-z * 10, y + 10, 4.6],
        [z * l * 0.5, y + 2, 3.8],
        [z * l * 0.92, y - 18, 2.5],
        [z * l * 1.04, y - 48, 0.6]
      ];
    });
    const crown = [
      [-10, -318, -58, -374],
      [-3, -330, -20, -382],
      [5, -330, 26, -380],
      [12, -318, 62, -366]
    ].map(([x, y, u, v]) => [
      [x, y, 4.6],
      [mix(x, u, 0.4), mix(y, v, 0.6), 3.4],
      [u, v, 0.6]
    ]);
    const seam = piece(
      [
        [-6, -10, 1],
        [-13, -100],
        [-10, -220],
        [0, -340, 1],
        [11, -220],
        [14, -100],
        [7, -10, 1]
      ],
      AM,
      {
        lit: [
          [
            [-2, -20, 1],
            [-8, -160],
            [0, -320, 1],
            [2, -160]
          ]
        ],
        shade: [
          [
            [5, 0, 1],
            [8, -160],
            [2, -340, 1],
            [30, -320, 1],
            [30, 0, 1]
          ]
        ],
        w: 4.4,
        moon: 0,
        warm: 0
      }
    );
    const roots = lashes(
      [
        [
          [-60, 2, 11],
          [-110, 12, 8],
          [-178, 20, 0.8]
        ],
        [
          [60, 2, 11],
          [110, 12, 8],
          [178, 20, 0.8]
        ],
        [
          [-10, 4, 10],
          [-30, 16, 7],
          [-64, 24, 0.8]
        ],
        [
          [14, 4, 10],
          [40, 16, 7],
          [72, 24, 0.8]
        ]
      ],
      BK,
      { w: 4.6 }
    );
    // the leaves it grew from, at its foot
    const foot =
      leaf(
        [
          [0, 6, 10],
          [-70, -4, 30],
          [-130, -44, 24],
          [-176, -104, 0.5]
        ],
        JD,
        PD,
        { root: 1, veins: 7, turns: [[0.4, 0.9, 1, 0.5]], w: 5 }
      ) +
      leaf(
        [
          [0, 6, 10],
          [70, -4, 30],
          [130, -44, 24],
          [178, -98, 0.5]
        ],
        JD,
        PD,
        { root: 1, veins: 7, turns: [[0.4, 0.9, -1, 0.5]], w: 5 }
      );
    const lap =
      leaf(
        [
          [-6, 10, 12],
          [-44, -4, 24],
          [-78, -44, 18],
          [-92, -96, 0.5]
        ],
        JA,
        PL,
        { root: 1, veins: 6, turns: [[0.42, 0.92, 1, 0.5]], w: 5 }
      ) +
      leaf(
        [
          [6, 10, 12],
          [44, -4, 24],
          [80, -40, 18],
          [96, -90, 0.5]
        ],
        JA,
        PL,
        { root: 1, veins: 6, turns: [[0.42, 0.92, -1, 0.5]], w: 5 }
      );
    return box(
      -210,
      -388,
      420,
      420,
      roots + foot + side(-1) + side(1) + seam + lashes(crown, TH, { w: 4.4 }) + lashes(cross, TH, { w: 4 }) + lap
    );
  };
  const seed = () => {
    const R = rnd(3),
      ray = (a, r, w) => [Math.cos(a) * r, Math.sin(a) * r, w],
      T = [...Array(12)].map((_, i) => {
        const a = (i / 12) * 2 * PI + 0.2;
        return [ray(a, 26, 6.4), ray(a + 0.06, 44, 3.8), ray(a + 0.2, 57 + 6 * R(), 0.6)];
      });
    const face = [
      [-12, -10],
      [12, -14],
      [22, 8],
      [0, 20],
      [-20, 12]
    ].map(([x, y]) => [
      [x * 0.4, y * 0.4, 5],
      [x, y, 3.6],
      [x * 1.5, y * 1.5 - 4, 0.6]
    ]);
    return box(
      -70,
      -70,
      140,
      140,
      lashes(T, TH, { w: 4.2 }) +
        piece(
          [...Array(9)].map((_, i) => ray((i / 9) * 2 * PI, 35 + 3 * Math.sin(i * 2.4))),
          PL,
          {
            lit: [
              [
                [-40, -10, 1],
                [-10, -8],
                [14, -40, 1],
                [-40, -44, 1]
              ]
            ],
            shade: [
              [
                [-20, 40, 1],
                [14, 14],
                [40, -16, 1],
                [44, 44, 1]
              ]
            ],
            over:
              F(
                ribbon([
                  [-24, 14, 1],
                  [-4, 2, 3.4],
                  [20, -16, 1]
                ]),
                AM.c
              ) +
              F(
                ribbon([
                  [-12, 24, 0.8],
                  [4, 12, 2.6],
                  [24, 2, 0.8]
                ]),
                AM.co
              ),
            moon: 5,
            warm: 5,
            w: 5.2
          }
        ) +
        lashes(face, TH, { w: 3 })
    );
  };
  const flower = () => {
    // twelve long petals of ivory veined with plum, turned back like tongues; a crown of threads; a well of amber
    const petal = (a, l, w, M, b, o = {}) => {
      const c = Math.cos(a),
        s = Math.sin(a),
        z = (x, y, h) => [x * c - y * s, x * s + y * c, h];
      return leaf(
        [
          z(26, 0, 11),
          z(l * 0.3, -b * 0.3, w * 0.92),
          z(l * 0.54, b * 0.2, w),
          z(l * 0.74, b * 1.2, w * 0.6),
          z(l * 0.9, b * 2.4, w * 0.24),
          z(l, b * 4.2, 0.5)
        ],
        M,
        PL,
        { root: 1, veins: 7, reach: 0.15, w: 5.4, moon: 6, warm: 5, rib: 1.1, flush: PL.cj, wave: [0.07, 7], ...o }
      );
    };
    const pale = { ...IV, c: '#d9ccd2', cj: '#fbf4e6', co: '#a592b4' },
      dim = { ...IV, c: '#a594b4', cj: '#cdbfcb', co: '#74628e' },
      R = rnd(8),
      six = f => [...Array(6)].map((_, i) => f(i, i % 2 ? 1 : -1)).join('');
    const petals =
      six((i, k) => petal((i * PI) / 3 + 0.5, 172, 31, dim, 8 * k)) +
      six((i, k) => petal((i * PI) / 3 - 0.02, 184 - 10 * R(), 35, pale, -9 * k, { turns: [[0.42, 0.94, k, 0.42]] }));
    const ray = (a, r, w) => [Math.cos(a) * r, Math.sin(a) * r, w],
      threads = [...Array(34)].map((_, i) => {
        const a = (i / 34) * 2 * PI,
          l = (i % 2 ? 84 : 66) + 6 * R();
        return [ray(a, 30, 2.6), ray(a + 0.05, l * 0.7, 2), ray(a + 0.16, l, 0.9)];
      }),
      tips = threads
        .filter((_, i) => i % 2)
        .map(q => drop(q[2][0], q[2][1], 3.6, { halo: 0, w: 1.4 }))
        .join('');
    const ring = piece(
        [...Array(12)].map((_, i) => ray((i / 12) * 2 * PI, 38)),
        LQ,
        {
          shade: [
            [
              [-40, 10, 1],
              [0, 16],
              [44, -10, 1],
              [50, 50, 1],
              [-40, 50, 1]
            ]
          ],
          over: F(
            [...Array(30)]
              .map((_, i) => ribbon([ray((i / 15) * PI, 26, 0.6), ray((i / 15) * PI + 0.05, 33, 1.5), ray((i / 15) * PI + 0.08, 39, 1)]))
              .join(''),
            LQ.t,
            0.8
          ),
          w: 5,
          moon: 4,
          warm: 4
        }
      ),
      star = [...Array(5)].map((_, i) => {
        const a = (i / 5) * 2 * PI - PI / 2;
        return [ray(a, 6, 4), ray(a, 19, 3), ray(a + 0.12, 31, 1.4)];
      });
    return box(
      -200,
      -200,
      400,
      400,
      petals +
        lashes(threads, PL, { w: 2.8 }) +
        tips +
        ring +
        F(dot(0, 0, 27), AM.co) +
        F(dot(-1, -2, 22), AM.c) +
        F(dot(-3, -5, 14), AM.cj) +
        F(dot(-5, -8, 6), '#ffffff') +
        lashes(star, JA, { w: 3 })
    );
  };
  return { weapon, chain, extra: () => ({ trap: trap(), trapShut: trapShut(), seed: seed(), flower: flower() }) };
};
module.exports.TIP = TIP;
// a look at them all: node utsubo-things.js [art]
if (require.main === module)
  (async () => {
    const { shoot } = await import('./samurai-shot.mjs'),
      art = process.argv.includes('art'),
      K = require(art ? './utsubo-art-kit.js' : './utsubo-kit.js'),
      T = module.exports(K),
      X = T.extra(),
      c = T.chain();
    const put = (q, x, y, k = 1) =>
        `<g transform="translate(${x} ${y}) scale(${k})"><g transform="translate(${q.x} ${q.y})">${q.svg}</g></g>`,
      rope = [...Array(9)].map((_, i) => put(i % 2 ? c.side : c.link, 330 + TIP[0] * 1.4 - 330 + i * 38, 570, 1.4)).join('');
    const all =
      put(X.trap, 290, 300) +
      put(X.trapShut, 800, 420) +
      put(X.flower, 1240, 240) +
      put(X.seed, 1530, 150, 1.4) +
      put(T.weapon(), 60, 560, 1.4) +
      rope +
      put(c.weight, 60 + TIP[0] * 1.4 + 330, 570, 1.4) +
      put(c.link, 1100, 560, 3) +
      put(c.side, 1270, 560, 3) +
      put(c.weight, 1390, 560, 1.8);
    await shoot([
      {
        svg: (K.defs ? `<defs>${K.defs()}</defs>` : '') + all,
        w: 1660,
        h: 680,
        box: '0 0 1660 680',
        bg: '#4a4a8c',
        out: `utsubo/things${art ? '-art' : ''}.jpg`
      }
    ]);
    process.exit(0);
  })();
