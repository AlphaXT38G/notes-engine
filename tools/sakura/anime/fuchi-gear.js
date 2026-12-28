// What Fuchi wears and carries: the wrestler's belt of plaited straw and its paper streamers, the loin mat, the net over his shoulder (a
// gourd, two river stones), the gourd at the end of its cord (his `weapon`), and what the game draws of his (extra()): the water of
// his dish, a wave, an eddy, a gourd.
module.exports = K => {
  const { INK, M, F, mix, clamp, sm, flat, line, ribbon, stroke, piece, braid, patchwork, shide, rope, put, along, rnd, path } = K,
    PI = Math.PI;
  const { STRAW, NET, STONE, GOURD, CORD, WOOD, WATER } = M;
  const PTS = {
    shideA: [
      [404, 1070],
      [398, 1136],
      [392, 1204]
    ],
    shideB: [
      [626, 1078],
      [632, 1146],
      [638, 1216]
    ],
    shideC: [
      [736, 1042],
      [744, 1106],
      [752, 1170]
    ],
    flap: [
      [516, 1076],
      [510, 1150],
      [504, 1246]
    ],
    net: [
      [716, 858],
      [724, 950],
      [730, 1066]
    ]
  };

  // ---------- the belt
  const BELT = [
    [322, 966],
    [348, 1014],
    [412, 1052],
    [500, 1072],
    [590, 1072],
    [684, 1050],
    [760, 1008],
    [802, 950]
  ];
  const belt = () => {
    // wisps of straw that have come out of it
    const wisps = F(
      [
        [372, 1046, 356, 1078],
        [452, 1088, 446, 1116],
        [560, 1100, 572, 1126],
        [660, 1084, 676, 1108],
        [776, 1026, 800, 1040],
        [540, 1046, 530, 1030]
      ]
        .map(([a, b, c, d]) =>
          stroke(
            [
              [a, b],
              [(a + c) / 2 + 3, (b + d) / 2],
              [c, d]
            ],
            4.4,
            { a: 0.8, b: 0.1 }
          )
        )
        .join(''),
      INK
    );
    return wisps + braid(BELT, 31, { w: 6 });
  };
  // the mat that goes between his legs, woven, darker: it is in the shade of his belly
  const mat = () => {
    const L = [
      [330, 950, 3],
      [328, 1016],
      [352, 1070],
      [420, 1100],
      [486, 1134],
      [536, 1160],
      [590, 1154],
      [644, 1120],
      [724, 1092],
      [784, 1040],
      [800, 950, 3],
      [560, 900, 2]
    ];
    const S = { ...STRAW, c: STRAW.co, cj: STRAW.c, co: STRAW.cn };
    let weave = '';
    for (let i = 0; i < 26; i++)
      for (let j = 0; j < 9; j++) {
        const x = 330 + i * 19 + (j % 2) * 9.5,
          y = 1036 + j * 15 + 30 * Math.sin((PI * (x - 320)) / 480) - 30;
        weave += stroke(
          [
            [x, y],
            [x + 12, y + 1]
          ],
          3.6,
          { a: 0.6, b: 0.6 }
        );
      }
    return piece(L, S, {
      as: 'cloth',
      lit: [
        [
          [320, 1000, 1],
          [420, 1060],
          [470, 1100, 1],
          [420, 1120, 1],
          [320, 1090, 1]
        ]
      ],
      shade: [
        [
          [600, 1000, 1],
          [596, 1090],
          [560, 1180, 1],
          [820, 1180, 1],
          [820, 940, 1]
        ]
      ],
      over: F(weave, S.cn, 0.8),
      moon: 6,
      warm: 5,
      w: 5.6
    });
  };
  const flap = () => {
    const A = along(
        PTS.flap.map(([x, y], i) => [x, y, [44, 46, 43][i]]),
        10
      ),
      pts = [...A.side(0, 1, 1), ...A.side(0, 1, -1).reverse()];
    let h = F(path(pts), STRAW.c) + F(A.strip(0, 1, 0.3, 1.1), STRAW.cj) + F(A.strip(0, 1, -1.1, -0.44), STRAW.co),
      warp = '';
    for (let i = 0; i < 15; i++)
      for (let j = 0; j < 7; j++) {
        const t = (i + 0.5) / 15,
          k = -0.86 + j * 0.285 + (i % 2) * 0.14;
        warp += stroke([A.at(t, k), A.at(t + 0.004, k + 0.17)], 4.6, { a: 0.6, b: 0.6 });
      }
    h += F(warp, STRAW.cn, 0.8);
    // two bands dyed red, the shade of the belt
    for (const t of [0.66, 0.74])
      h +=
        F(A.strip(t, t + 0.045, -1.1, 1.1), CORD.c) +
        F(A.strip(t, t + 0.045, 0.3, 1.1), CORD.cj) +
        F(A.strip(t, t + 0.045, -1.1, -0.44), CORD.co);
    h += F(A.strip(0, 0.14, -1.1, 1.1), STRAW.cn, 0.7);
    const r = rnd(12);
    let fringe = '';
    for (let j = 0; j < 13; j++) {
      const a = A.at(1, -0.95 + (j * 1.9) / 12),
        l = 24 + r() * 14,
        x = (r() - 0.5) * 10;
      fringe +=
        F(
          stroke(
            [
              [a[0], a[1] - 8],
              [a[0] + x * 0.4, a[1] + l * 0.5],
              [a[0] + x, a[1] + l]
            ],
            7.6,
            { a: 0.9, b: 0.2 }
          ),
          INK
        ) +
        F(
          stroke(
            [
              [a[0], a[1] - 8],
              [a[0] + x * 0.4, a[1] + l * 0.5],
              [a[0] + x, a[1] + l - 3]
            ],
            4,
            { a: 0.9, b: 0.2 }
          ),
          j > 7 ? STRAW.cj : j > 3 ? STRAW.c : STRAW.co
        );
    }
    return fringe + patchwork(pts, h, 5.6);
  };
  const streamer = n => shide(PTS[n], n === 'shideC' ? 22 : 26, 4);

  // ---------- a gourd with two bellies, z times 150 long, its stopper at p, hanging in the direction a (radians, a quarter turn: down)
  const gourd = (p, a, z, o = {}) => {
    const at = L => put(L, p, a - PI / 2, z);
    const body = piece(
      at([
        [-9, 14, 1],
        [-11, 26],
        [-26, 40],
        [-30, 60],
        [-19, 78],
        [-17, 86],
        [-34, 100],
        [-45, 126],
        [-36, 152],
        [-12, 164],
        [12, 164],
        [36, 152],
        [45, 126],
        [34, 100],
        [17, 86],
        [19, 78],
        [30, 60],
        [26, 40],
        [11, 26],
        [9, 14, 1]
      ]),
      GOURD,
      {
        as: 'gourd',
        lit: [
          at([
            [-12, 30, 1],
            [-28, 48],
            [-26, 66],
            [-10, 72],
            [0, 54],
            [2, 34, 1]
          ]),
          at([
            [-22, 92, 1],
            [-44, 116],
            [-40, 142],
            [-18, 150],
            [2, 126],
            [2, 100, 1]
          ])
        ],
        bright: [
          at([
            [-18, 46, 1],
            [-22, 56],
            [-16, 64, 1],
            [-12, 54]
          ]),
          at([
            [-28, 112, 1],
            [-34, 126],
            [-26, 138, 1],
            [-20, 122]
          ])
        ],
        shade: [
          at([
            [14, 20, 1],
            [16, 50],
            [8, 76, 1],
            [60, 90, 1],
            [60, 10, 1]
          ]),
          at([
            [10, 84, 1],
            [24, 110],
            [22, 140],
            [-6, 158, 1],
            [20, 190, 1],
            [70, 160, 1],
            [60, 84, 1]
          ])
        ],
        deep: [
          at([
            [30, 100, 1],
            [36, 128],
            [20, 152],
            [0, 166, 1],
            [60, 180, 1],
            [60, 90, 1]
          ])
        ],
        moon: 4,
        warm: 4,
        w: o.w || 5
      }
    );
    const plug = piece(
      at([
        [-7, -6, 1],
        [7, -6, 1],
        [9, 16, 1],
        [-9, 16, 1]
      ]),
      WOOD,
      {
        lit: [
          at([
            [-8, -8, 1],
            [-1, -8, 1],
            [-1, 18, 1],
            [-10, 18, 1]
          ])
        ],
        moon: 0,
        warm: 0,
        w: 4
      }
    );
    // red cord round its waist
    const tie = [78, 86]
      .map(
        y =>
          F(
            stroke(
              at([
                [-20, y - 2],
                [0, y + 4],
                [20, y - 2]
              ]),
              9.6 * z + 2,
              { a: 0.8, b: 0.8 }
            ),
            INK
          ) +
          F(
            stroke(
              at([
                [-18, y - 2],
                [0, y + 4],
                [18, y - 2]
              ]),
              6 * z,
              { a: 0.8, b: 0.8 }
            ),
            CORD.c
          ) +
          F(
            stroke(
              at([
                [-16, y - 3],
                [-2, y + 2]
              ]),
              2.4 * z,
              { a: 0.5, b: 0.5 }
            ),
            CORD.cj
          )
      )
      .join('');
    return plug + body + tie;
  };
  const stone = ([x, y], r, a) =>
    piece(
      put(
        [
          [-r, 0],
          [-r * 0.7, -r * 0.6],
          [0, -r * 0.76],
          [r * 0.8, -r * 0.5],
          [r, r * 0.1],
          [r * 0.6, r * 0.66],
          [-r * 0.3, r * 0.7]
        ],
        [x, y],
        a
      ),
      STONE,
      {
        as: 'stone',
        lit: [
          put(
            [
              [-r, 0, 1],
              [-r * 0.7, -r * 0.64],
              [r * 0.2, -r * 0.8, 1],
              [0, -r * 0.3],
              [-r * 0.5, r * 0.1]
            ],
            [x, y],
            a
          )
        ],
        shade: [
          put(
            [
              [r * 0.7, -r * 0.6, 1],
              [r * 0.5, r * 0.1],
              [-r * 0.4, r * 0.5, 1],
              [0, r, 1],
              [r * 1.2, r, 1]
            ],
            [x, y],
            a
          )
        ],
        over: F(
          stroke(
            put(
              [
                [-r * 0.6, r * 0.1],
                [0, -r * 0.04],
                [r * 0.8, r * 0.14]
              ],
              [x, y],
              a
            ),
            3.4,
            { a: 0.1, b: 0.1 }
          ),
          STONE.cl,
          0.6
        ),
        moon: 3,
        warm: 3,
        w: 4.6
      }
    );
  // the net: its cords cross in lozenges over what it holds, knotted where they meet
  const strap = () => {
    const L = [
        [384, 584],
        [440, 640],
        [520, 712],
        [610, 786],
        [690, 846],
        [722, 868]
      ],
      off = (dx, dy) => L.map(([x, y], i) => [x + dx * Math.sin(i * 1.3), y + dy * Math.sin((i / 5) * PI)]);
    return (
      F(
        stroke(
          L.map(([x, y]) => [x + 3, y + 16]),
          15,
          { a: 0.6, b: 0.6 }
        ),
        M.PALE.cn,
        0.7
      ) +
      rope(off(4, 18), 6, NET, { w: 4.4 }) +
      rope(off(-4, -4), 8, NET, { w: 5 })
    );
  };
  const net = () => {
    const A = along(
        PTS.net.map(p => [...p, 1]),
        10
      ),
      wide = t => 62 * Math.pow(Math.sin(PI * clamp(0.04 + t * 0.9)), 0.62) * mix(0.5, 1, sm(0, 0.5, t)),
      g = (t, k) => {
        const p = A.at(clamp(t), 0),
          q = A.at(clamp(t), 1);
        return [p[0] + (p[0] - q[0]) * k * wide(t), p[1] + (p[1] - q[1]) * k * wide(t)];
      };
    const inside = gourd([716, 896], PI / 2 - 0.24, 0.74, { w: 4.6 }) + stone([704, 1030], 31, 0.2) + stone([752, 1040], 27, -0.5);
    let ink = '',
      cord = '',
      knots = '';
    const N = 6;
    for (let i = -N; i <= N; i++)
      for (const s of [-1, 1]) {
        const Q = [];
        for (let j = 0; j <= 18; j++) {
          const t = j / 18,
            k = (i / N) * 2 + s * t * 2;
          if (k < -1.02 || k > 1.02) continue;
          Q.push(g(t, Math.sin((clamp(k, -1, 1) * PI) / 2)));
        }
        if (Q.length < 2) continue;
        ink += stroke(Q, 6.4, { a: 0.9, b: 0.9 });
        cord += stroke(Q, 3, { a: 0.9, b: 0.9 });
      }
    for (let i = 0; i <= N * 2; i++)
      for (let j = 0; j <= 6; j++) {
        const t = j / 6 + (i % 2 ? 1 / 12 : 0),
          k = i / N - 1;
        if (t > 1) continue;
        const p = g(t, Math.sin((k * PI) / 2));
        knots += flat([
          [p[0] - 4, p[1]],
          [p[0], p[1] - 4],
          [p[0] + 4, p[1]],
          [p[0], p[1] + 4]
        ]);
      }
    const top = PTS.net[0];
    return (
      inside +
      F(ink, INK) +
      F(cord, NET.cj) +
      F(knots, NET.c) +
      rope(
        [
          [top[0] - 8, top[1] - 12],
          [top[0], top[1] + 14],
          [top[0] + 4, top[1] + 34]
        ],
        11,
        NET,
        { w: 5 }
      )
    );
  };

  // ---------- the gourd at the end of its cord, told from the hand: the cord goes away along x
  const LONG = 150;
  const weapon = () => {
    const x = -16,
      y = -62,
      w = 390,
      h = 124,
      o = [-x, -y];
    const cord = [
      [-6, 0],
      [40, 5],
      [92, -4],
      [LONG + 4, 0]
    ].map(p => [p[0] + o[0], p[1] + o[1]]);
    const tail = s =>
      F(
        stroke(
          [
            [LONG + 96, 0],
            [LONG + 120, s * 34],
            [LONG + 158, s * 44],
            [LONG + 196, s * 36]
          ].map(p => [p[0] + o[0], p[1] + o[1]]),
          10,
          { a: 0.8, b: 0.5 }
        ),
        INK
      ) +
      F(
        stroke(
          [
            [LONG + 96, 0],
            [LONG + 120, s * 34],
            [LONG + 158, s * 44],
            [LONG + 194, s * 36]
          ].map(p => [p[0] + o[0], p[1] + o[1]]),
          5.6,
          { a: 0.8, b: 0.5 }
        ),
        CORD.c
      );
    return { x, y, w, h, svg: tail(1) + rope(cord, 6, CORD, { w: 4.6 }) + gourd([LONG + o[0], o[1]], 0, 1.06) };
  };

  // ---------- extras. A drawing in a box of its own, w x h
  const water = (pts, o = {}) => piece(pts, WATER, { as: 'water', moon: 6, warm: 0, w: 5.4, ...o });
  const drop = (x, y, r) =>
    water(
      [
        [x, y - r * 1.5, 1],
        [x - r * 0.8, y - r * 0.1],
        [x - r * 0.6, y + r * 0.7],
        [x, y + r],
        [x + r * 0.6, y + r * 0.7],
        [x + r * 0.8, y - r * 0.1]
      ],
      {
        lit: [
          [
            [x - r * 0.1, y - r * 1.4, 1],
            [x - r * 0.8, y],
            [x - r * 0.4, y + r * 0.7, 1],
            [x - r * 0.1, y]
          ]
        ],
        moon: r > 8 ? 3 : 0,
        w: 3.8
      }
    );
  // the water of the dish, out of it: it keeps the shape of the bone
  const dishWater = () => {
    const w = 260,
      h = 120,
      c = [130, 46],
      R = [118, 23],
      ring = (k, dy = 0, a0 = 0, a1 = 2 * PI, n = 40) =>
        [...Array(n + 1)].map((_, i) => [
          c[0] + Math.cos(mix(a0, a1, i / n)) * R[0] * k,
          c[1] + dy + Math.sin(mix(a0, a1, i / n)) * R[1] * k
        ]);
    const body = [...ring(1, 0, PI, 2 * PI, 20), [228, 66], [196, 88], [160, 98], [130, 100], [96, 97], [60, 86], [32, 66]];
    return {
      w,
      h,
      svg:
        water(
          { P: body, open: body.map(() => false) },
          {
            lit: [
              [
                [10, 50, 1],
                [40, 72],
                [80, 90],
                [120, 96, 1],
                [90, 80],
                [50, 62],
                [22, 44, 1]
              ]
            ],
            shade: [
              [
                [150, 70, 1],
                [200, 66],
                [250, 46, 1],
                [240, 90, 1],
                [150, 110, 1],
                [120, 98]
              ]
            ],
            deep: [
              [
                [190, 84, 1],
                [220, 70],
                [250, 50, 1],
                [250, 100, 1],
                [180, 110, 1]
              ]
            ]
          }
        ) +
        F(path(ring(0.97)), WATER.cj) +
        F(path([...ring(0.97, 0, PI, 2 * PI, 20), ...ring(0.8, 2, 2 * PI, PI, 20)]), WATER.co) +
        F(path(ring(0.7, 2)), WATER.c) +
        F(path(ring(0.25, 3).map(p => [p[0] - 28, p[1]])), K.EYE.moon) +
        F(path(ring(0.14, 2).map(p => [p[0] - 32, p[1]])), '#ffffff') +
        F(
          [
            [40, 56, 60],
            [120, 62, 70],
            [170, 46, 40]
          ]
            .map(([x, y, l]) =>
              ribbon([
                [x, y, 0.3],
                [x + l / 2, y + 2, 2],
                [x + l, y - 1, 0.3]
              ])
            )
            .join(''),
          WATER.cl,
          0.9
        ) +
        F(ribbon(ring(0.99).map(p => [...p, 1.8])), INK) +
        drop(34, 104, 9) +
        drop(216, 108, 7)
    };
  };
  // a wave that rises and falls towards the left, its crest in fingers of foam
  const wave = () => {
    const w = 620,
      h = 520,
      FOAM = M.FOAM;
    const back = [
        [610, 512, 1],
        [596, 430],
        [560, 330],
        [500, 226],
        [420, 138],
        [330, 76],
        [236, 48],
        [150, 62],
        [92, 108],
        [66, 166, 1]
      ],
      hollow = [
        [92, 186, 1],
        [130, 150],
        [186, 138],
        [238, 160],
        [262, 214],
        [252, 290],
        [214, 370],
        [150, 446],
        [70, 512, 1]
      ];
    const L = [...back, ...hollow];
    // lines of the current, from the foot to the crest
    const flow = [0.14, 0.28, 0.42, 0.56, 0.7, 0.84].map(k => {
      const A = line(
          back.map(p => p.slice(0, 2)),
          8
        ),
        B = line(
          [...hollow].reverse().map(p => p.slice(0, 2)),
          8
        );
      return [...Array(15)].map((_, i) => {
        const t = i / 14,
          p = A[Math.round(t * (A.length - 1))],
          q = B[Math.round(t * (B.length - 1))];
        return [mix(p[0], q[0], k), mix(p[1], q[1], k)];
      });
    });
    const body = water(L, {
      lit: [
        [...flow[3].map((p, i) => [...p, i % 14 ? 0 : 1]), ...[...flow[4]].reverse().map((p, i) => [...p, i % 14 ? 0 : 1])],
        [
          ...flow[0].map((p, i, a) => [...p, i % (a.length - 1) ? 0 : 1]),
          ...[...flow[1]].reverse().map((p, i, a) => [...p, i % (a.length - 1) ? 0 : 1])
        ]
      ],
      shade: [
        [
          ...hollow.slice(1, -1).map((p, i, a) => [...p.slice(0, 2), i % (a.length - 1) ? 0 : 1]),
          [280, 480, 1],
          [330, 370],
          [340, 260],
          [310, 170],
          [250, 120],
          [180, 116, 1]
        ]
      ],
      deep: [
        [
          ...hollow.slice(2, -2).map((p, i, a) => [...p.slice(0, 2), i % (a.length - 1) ? 0 : 1]),
          [250, 420, 1],
          [292, 320],
          [296, 230],
          [262, 160],
          [210, 130, 1]
        ]
      ],
      over:
        flow.map((P, i) => F(stroke(P, i % 2 ? 4 : 6, { a: 0.1, b: 0.2 }), i % 2 ? WATER.cl : WATER.cn, i % 2 ? 0.8 : 0.9)).join('') +
        F(
          ribbon(
            line(
              [
                [520, 500],
                [500, 400],
                [452, 300],
                [384, 214],
                [300, 154]
              ].map((p, i) => [...p, [1, 4, 5, 4, 1][i]]),
              8
            )
          ),
          WATER.cl,
          0.7
        ),
      w: 7
    });
    // foam: a band along a line, its edge torn in claws that curl over, one large and two small ones on it.
    // T: [place on the line, the way it goes, how far, how wide]
    const claws = (L, T, back, tone = {}) => {
      const P = [...back.map(p => [...p])],
        lit = [],
        deep = [];
      T.forEach(([t, d, l, z]) => {
        const x = clamp(t) * (L.length - 1),
          i = Math.min(L.length - 2, Math.floor(x)),
          p = [mix(L[i][0], L[i + 1][0], x - i), mix(L[i][1], L[i + 1][1], x - i)],
          u = [Math.cos(d), Math.sin(d)],
          v = [-u[1], u[0]],
          g = (e, k) => [p[0] + u[0] * e * l + v[0] * k * z, p[1] + u[1] * e * l + v[1] * k * z];
        P.push(
          [...g(-0.1, 1), 1],
          g(0.34, 1.02),
          g(0.66, 0.74),
          [...g(1, -0.1), 1],
          g(0.72, 0.1),
          [...g(0.62, 0), 1],
          g(0.7, -0.3),
          [...g(0.76, -0.78), 1],
          g(0.5, -0.5),
          [...g(0.34, -0.5), 1],
          g(0.36, -0.8),
          [...g(0.3, -1.24), 1],
          g(0.1, -0.9)
        );
        lit.push([[...g(-0.2, 0.9), 1], g(0.34, 0.92), g(0.7, 0.66), [...g(0.98, -0.06), 1], g(0.6, 0.36), [...g(-0.2, 0.2), 1]]);
        deep.push([[...g(-0.16, -0.5), 1], g(0.2, -0.4), [...g(0.4, -0.5), 1], [...g(0.28, -1.3), 1], [...g(-0.2, -1.2), 1]]);
      });
      return piece(P, { ...FOAM, ...tone }, { as: 'foam', lit, shade: deep, moon: 3.4, warm: 0, w: 4.8 });
    };
    const crest = line(
      [
        [372, 98],
        [300, 66],
        [226, 50],
        [156, 66],
        [102, 108],
        [74, 164],
        [72, 206]
      ],
      12
    );
    const foam = claws(
      crest,
      [
        [0.97, 1.55, 60, 17],
        [0.83, 1.3, 58, 22],
        [0.67, 1.5, 66, 25],
        [0.5, 1.85, 70, 25],
        [0.34, 2.1, 62, 24],
        [0.19, 2.3, 50, 20],
        [0.06, 2.4, 36, 15]
      ],
      [
        [384, 108, 1],
        [312, 50],
        [232, 26],
        [150, 40],
        [86, 86],
        [50, 150],
        [46, 214, 1]
      ]
    );
    // where it breaks at its foot
    const base = line(
      [
        [596, 500],
        [470, 488],
        [330, 494],
        [190, 484],
        [60, 500]
      ],
      12
    );
    const foot = claws(
      base,
      [
        [0.04, -2.3, 44, 18],
        [0.17, -2.2, 60, 20],
        [0.3, -2.4, 48, 19],
        [0.44, -2.2, 66, 22],
        [0.58, -2.5, 46, 19],
        [0.71, -2.3, 62, 21],
        [0.84, -2.6, 50, 19],
        [0.96, -2.8, 44, 15]
      ],
      [
        [14, 517, 1],
        [610, 517, 1]
      ]
    );
    return {
      w,
      h,
      svg: body + foam + foot + drop(40, 60, 13) + drop(112, 26, 10) + drop(20, 236, 11) + drop(150, 220, 8) + drop(18, 128, 8)
    };
  };
  // an eddy on the ground: arms of water that turn round a black hole
  const whirl = () => {
    const w = 560,
      h = 170,
      c = [280, 88],
      at = (a, r) => [c[0] + Math.cos(a) * 270 * r, c[1] + Math.sin(a) * 76 * r + 10 * (1 - r)];
    const rim = [...Array(72)].map((_, i) => at((i / 72) * 2 * PI, 0.95 + 0.045 * Math.sin((i / 72) * 2 * PI * 9)));
    const arm = (a0, w0, col, op, turns = 1.5) =>
      F(
        ribbon(
          [...Array(46)].map((_, i) => {
            const t = i / 45,
              r = mix(0.93, 0.13, Math.pow(t, 0.8)),
              a = a0 + t * turns * 2 * PI;
            return [...at(a, r), w0 * Math.sin(PI * clamp(t * 0.92 + 0.06)) * (0.45 + 0.55 * Math.abs(Math.sin(a))) * mix(1, 0.5, t)];
          })
        ),
        col,
        op
      );
    let over = '';
    for (let i = 0; i < 5; i++)
      over +=
        arm((i * 2 * PI) / 5, 9, WATER.co, 1) +
        arm((i * 2 * PI) / 5 + 0.36, 5, WATER.cj, 1) +
        arm((i * 2 * PI) / 5 + 0.62, 2.4, WATER.cl, 0.95);
    const hole = z => path([...Array(30)].map((_, i) => at((i / 30) * 2 * PI, z)));
    return {
      w,
      h,
      svg:
        water({ P: rim, open: rim.map(() => false) }, { over: over + F(hole(0.2), WATER.cn) + F(hole(0.13), INK), moon: 7, w: 5.6 }) +
        drop(70, 34, 8) +
        drop(468, 28, 9)
    };
  };
  const extra = () => ({
    dish: dishWater(),
    wave: wave(),
    whirl: whirl(),
    gourd: { w: 110, h: 180, svg: gourd([55, 10], PI / 2, 0.98) }
  });
  return { belt, mat, flap, streamer, strap, net, weapon, extra, PTS, LONG };
};
