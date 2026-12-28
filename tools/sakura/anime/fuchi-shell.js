// What Fuchi carries on his back: a long ridged shell, seen from its edge, that has lived at the bottom of a pool for three hundred years:
// moss on its shoulders, two snails, an arrow shot long ago. weed(name): the river weeds that hang from it (chains).
module.exports = K => {
  const { INK, M, F, blend, mix, clamp, sm, flat, line, ribbon, stroke, piece, patch, tufts, lock, rnd, path, far } = K,
    PI = Math.PI;
  const { SHELL, RIM, MOSS, WEED, SNAIL, WOOD } = M;
  // its edge against his flank, and the line of its back; between the two, the round of it
  const EDGE = line(
      [
        [610, 500],
        [700, 508],
        [764, 566],
        [800, 670],
        [812, 790],
        [804, 906],
        [778, 1000],
        [730, 1078]
      ],
      12
    ),
    BACK = line(
      [
        [600, 476],
        [724, 446],
        [838, 488],
        [920, 590],
        [958, 730],
        [952, 876],
        [904, 1010],
        [822, 1100],
        [752, 1126]
      ],
      12
    );
  const on = (L, t) => {
    const x = clamp(t) * (L.length - 1),
      i = Math.min(L.length - 2, Math.floor(x));
    return [mix(L[i][0], L[i + 1][0], x - i), mix(L[i][1], L[i + 1][1], x - i)];
  };
  const N = 5; // plates from top to bottom
  // a point of it: t down, k from its edge (0) to the line of its back (1); each plate of the back has a knob
  const surface = (EDGE, BACK) => (t, k) => {
    const a = on(EDGE, t),
      b = on(BACK, t),
      s = Math.sin((clamp(k) * PI) / 2) * (k > 1 ? k : 1),
      z = sm(0.8, 1, k) * 15 * Math.pow(Math.abs(Math.sin((t * N + 0.5) * PI)), 0.7) - 6 * sm(0.8, 1, k),
      l = far(a, b) || 1;
    return [mix(a[0], b[0], s) + ((b[0] - a[0]) / l) * z, mix(a[1], b[1], s) + ((b[1] - a[1]) / l) * z];
  };
  // the surface on which plates, edge and moss are laid: the shell on his back; shut() lays them on the other one
  let at = surface(EDGE, BACK);
  // a plate: its growth rings, drawn closer and closer round the point where it began
  const plate = (t0, t1, k0, k1, i, dark) => {
    const c = [mix(t0, t1, 0.4), mix(k0, k1, 0.55)],
      r = rnd(i * 7 + Math.round(k0 * 90)),
      q = (t, k, z) => at(mix(c[0], mix(t0, t1, t), z), mix(c[1], mix(k0, k1, k), z)),
      cell = z => [
        [...q(0.02, 0.04, z), 1],
        q(-0.03, 0.5, z),
        [...q(0.02, 0.96, z), 1],
        q(0.5, 1.02, z),
        [...q(0.98, 0.96, z), 1],
        q(1.03, 0.5, z),
        [...q(0.98, 0.04, z), 1],
        q(0.5, -0.02, z)
      ];
    let h = '';
    [1, 0.8, 0.62, 0.45, 0.28].forEach((z, j) => {
      const e = z * (1 + (r() - 0.5) * 0.06);
      h += F(
        flat(cell(e)),
        dark ? [SHELL.cn, SHELL.co, SHELL.co, SHELL.c, SHELL.c][j] : [SHELL.co, SHELL.c, SHELL.c, SHELL.cj, SHELL.cj][j]
      );
      // each ring is a step: dark under it, light on its upper edge
      h += F(
        stroke([q(0.98, 0.04, e), q(1.03, 0.5, e), q(0.98, 0.96, e), q(0.5, 1.02, e)], 3, { a: 0.2, b: 0.1 }),
        j ? SHELL.cn : INK,
        j ? 0.75 : 1
      );
      if (j)
        h += F(stroke([q(0.5, -0.02, e), q(0.02, 0.04, e), q(-0.03, 0.5, e)], 2.4, { a: 0.1, b: 0.1 }), dark ? SHELL.cj : SHELL.cl, 0.7);
    });
    // the lines that run from the point to its corners
    for (const [t, k] of [
      [0.02, 0.1],
      [0.98, 0.1],
      [0.98, 0.94]
    ])
      h += F(stroke([q(t, k, 0.24), q(t, k, 0.96)], 2.4, { a: 0.1, b: 0.3 }), SHELL.cn, 0.8);
    return h;
  };
  // a snail: a spiral, its foot, two horns
  const snail = ([x, y], r, a) => {
    const put = (u, v) => [x + Math.cos(a) * u - Math.sin(a) * v, y + Math.sin(a) * u + Math.cos(a) * v],
      foot = piece(
        [
          [...put(-r * 1.3, r * 0.86), 1],
          put(-r * 0.6, r * 0.5),
          put(r * 0.8, r * 0.5),
          put(r * 1.5, r * 0.2),
          put(r * 1.9, r * 0.36),
          put(r * 1.7, r * 0.8),
          [...put(r * 0.6, r * 1.06), 1],
          put(-r * 0.4, r)
        ],
        M.SLUG,
        { moon: 2.4, warm: 0, w: 3.6 }
      ),
      horns = F(
        stroke([put(r * 1.6, r * 0.3), put(r * 1.9, -r * 0.24)], 3, { a: 1, b: 0.6 }) +
          stroke([put(r * 1.8, r * 0.36), put(r * 2.24, 0)], 3, { a: 1, b: 0.6 }),
        INK
      ),
      disc = z => [...Array(10)].map((_, i) => put(Math.cos((i / 10) * 6.283) * r * z, Math.sin((i / 10) * 6.283) * r * z * 0.96)),
      spiral = [...Array(26)].map((_, i) => {
        const t = i / 25,
          g = r * (0.96 - 0.86 * t),
          w = 0.6 + t * 12;
        return [...put(Math.cos(w) * g, Math.sin(w) * g), 1.9 * (1 - t * 0.5)];
      });
    return (
      horns +
      foot +
      piece(disc(1), SNAIL, {
        lit: [[[...put(-r, 0), 1], put(-r * 0.6, -r * 0.8), [...put(r * 0.4, -r * 0.9), 1], put(0, -r * 0.3), put(-r * 0.4, r * 0.2)]],
        shade: [[[...put(r, -r * 0.3), 1], put(r * 0.8, r * 0.8), [...put(-r * 0.6, r), 1], put(r * 0.2, r * 0.5)]],
        over: F(ribbon(spiral), SNAIL.t),
        moon: 3,
        warm: 2,
        w: 3.8
      })
    );
  };
  // moss: a cushion along a line of the shell, its lower edge in tufts
  const moss = (L, deep, seed) => {
    const top = L.map(([t, k]) => at(t, k)),
      low = L.map(([t, k, z = 1]) => {
        const p = at(t, k);
        return [p[0] - 4, p[1] + deep * z];
      });
    const P = [
      [...top[0], 1],
      ...top.slice(1, -1),
      [...top[top.length - 1], 1],
      ...tufts([...low].reverse(), { long: 15, gap: 14, lean: 0.1, seed, wild: 0.8 })
    ];
    const r = rnd(seed);
    const dots = [...Array(26)].map(() => {
      const t = r(),
        i = Math.min(top.length - 2, Math.floor(t * (top.length - 1))),
        u = t * (top.length - 1) - i,
        z = r();
      return [mix(top[i][0], top[i + 1][0], u), mix(mix(top[i][1], top[i + 1][1], u), mix(low[i][1], low[i + 1][1], u), z), z];
    });
    return piece(P, MOSS, {
      lit: [
        [
          ...top.map((p, i) => [...p, i ? 0 : 1]),
          ...[...top].reverse().map((p, i) => [mix(p[0], low[top.length - 1 - i][0], 0.4), mix(p[1], low[top.length - 1 - i][1], 0.4)])
        ]
      ],
      over:
        F(
          dots
            .filter(d => d[2] > 0.4)
            .map(([x, y]) =>
              stroke(
                [
                  [x, y],
                  [x + 1, y + 9]
                ],
                3,
                { a: 0.3, b: 0.1 }
              )
            )
            .join(''),
          MOSS.co
        ) +
        F(
          dots
            .filter(d => d[2] <= 0.4)
            .map(([x, y]) =>
              stroke(
                [
                  [x, y],
                  [x, y + 7]
                ],
                2.6,
                { a: 0.3, b: 0.1 }
              )
            )
            .join(''),
          MOSS.cl,
          0.9
        ),
      moon: 4,
      warm: 3,
      w: 4.4
    });
  };
  // the arrow: a shaft that goes in under a plate, snapped once, its grey feathers in rags
  const arrow = (A = at(0.24, 0.72)) => {
    const B = [A[0] + 62, A[1] - 50],
      C = [B[0] + 66, B[1] - 22],
      rod = (p, q, w) => {
        const l = far(p, q),
          x = (-(q[1] - p[1]) / l) * w,
          y = ((q[0] - p[0]) / l) * w;
        return piece(
          [
            [p[0] + x, p[1] + y, 1],
            [q[0] + x, q[1] + y, 1],
            [q[0] - x, q[1] - y, 1],
            [p[0] - x, p[1] - y, 1]
          ],
          WOOD,
          {
            lit: [
              [
                [p[0] - x, p[1] - y, 1],
                [q[0] - x, q[1] - y, 1],
                [q[0], q[1], 1],
                [p[0], p[1], 1]
              ]
            ],
            moon: 0,
            warm: 0,
            w: 4
          }
        );
      };
    const u = [(C[0] - B[0]) / far(B, C), (C[1] - B[1]) / far(B, C)],
      v = [-u[1], u[0]],
      g = (a, b) => [B[0] + u[0] * a + v[0] * b, B[1] + u[1] * a + v[1] * b];
    const vane = s =>
      piece(
        [
          [...g(26, 0), 1],
          g(36, s * 13),
          [...g(48, s * 19), 1],
          [...g(50, s * 11), 1],
          [...g(60, s * 20), 1],
          g(74, s * 20),
          [...g(86, s * 17), 1],
          [...g(76, s * 8), 1],
          [...g(80, 0), 1]
        ],
        M.FEATHER,
        {
          shade: s > 0 ? [[[...g(26, 0), 1], [...g(80, 0), 1], [...g(80, s * 8), 1], g(50, s * 9)]] : [],
          over: F([40, 54, 68].map(a => stroke([g(a, 0), g(a + 9, s * 18)], 2, { a: 0.4, b: 0.1 })).join(''), INK, 0.7),
          moon: 2.6,
          warm: 2,
          w: 3.6
        }
      );
    const splinters =
      F(
        flat([
          [...g(-6, -4), 1],
          [...g(-20, -13), 1],
          [...g(-2, -6), 1],
          [...g(-8, -20), 1],
          [...g(8, -4), 1]
        ]),
        WOOD.cj
      ) + F(stroke([g(-20, -13), g(-2, -4)], 2.6, { a: 0.2, b: 0.6 }) + stroke([g(-8, -20), g(6, -4)], 2.6, { a: 0.2, b: 0.6 }), INK);
    return { back: vane(-1), front: rod(A, B, 5.4) + rod(g(-3, 0), C, 5) + splinters + vane(1), hole: A };
  };

  const steps = [...Array(61)].map((_, i) => i / 60);
  // the horn of it: what is drawn on the surface `at`, inside the outline O; hollow: what is seen under its edge
  const horn = (O, hollow = '') => {
    let plates = '';
    // the plates of the back, half of each seen; then those of the flank, half a plate lower
    for (let i = 0; i < N; i++) plates += plate(i / N, (i + 1) / N, 0.62, 1.12, i + 20, 1);
    for (let i = -1; i < N; i++) plates += plate(clamp((i + 0.5) / N), clamp((i + 1.5) / N), 0.24, 0.66, i + 2, 0);
    // a fold of light where the flank turns into the back
    const ridge = (k, w, c, op) =>
      F(
        ribbon(steps.map(t => [...at(t, k + 0.012 * Math.sin(t * N * 6.283)), w * Math.pow(Math.abs(Math.sin((t * N + 0.5) * PI)), 2)])),
        c,
        op
      );
    const body = piece(O, SHELL, {
      as: 'shell',
      // (his own art has waves there)
      over:
        (K.shell
          ? K.shell(at)
          : plates +
            ridge(0.47, 4.6, SHELL.cl, 0.75) +
            F(path([...steps.map(t => at(t, 0.86)), ...[...steps].reverse().map(t => at(t, 1.2))]), SHELL.cn, 0.42) +
            F(path([...steps.map(t => at(t, 0.27)), ...[...steps].reverse().map(t => at(t, 0))]), SHELL.cn, 0.55)) + hollow,
      moon: 5,
      warm: 9,
      w: 6.6
    });
    // the edge: a row of small plates, turned up, light, that catch the moon
    const n = 11;
    let rimmed = '';
    for (let i = n - 1; i >= 0; i--) {
      const a = i / n,
        b = (i + 1) / n,
        P = [
          [...at(a, -0.02), 1],
          at(mix(a, b, 0.5), -0.05),
          [...at(b, -0.02), 1],
          [...at(b + 0.012, 0.2), 1],
          at(mix(a, b, 0.55), 0.235),
          [...at(a + 0.012, 0.2), 1]
        ];
      rimmed += piece(P, RIM, {
        lit: [
          [[...at(a, 0), 1], at(mix(a, b, 0.5), -0.03), [...at(b, 0), 1], [...at(b, 0.08), 1], at(mix(a, b, 0.5), 0.09), [...at(a, 0.1), 1]]
        ],
        shade: [
          [
            [...at(b - 0.024, -0.02), 1],
            [...at(b + 0.02, -0.02), 1],
            [...at(b + 0.02, 0.26), 1],
            [...at(b - 0.016, 0.26), 1]
          ]
        ],
        over: F(stroke([at(mix(a, b, 0.42), 0.02), at(mix(a, b, 0.48), 0.18)], 2.4, { a: 0.3, b: 0.1 }), RIM.cn, 0.8),
        moon: 3,
        warm: 3,
        w: 4.4
      });
    }
    return body + rimmed;
  };
  const shell = () => {
    const back = steps.map(t => at(t, 1)),
      // what is behind him: it shows when his chest bends and his shell leaves his loins
      under = [
        [716, 1104],
        [664, 1070],
        [620, 1010],
        [580, 900],
        [566, 760],
        [576, 600],
        [590, 500]
      ],
      O = { P: [...back, ...under], open: null };
    O.open = O.P.map((_, i) => i > back.length + 1);
    const A = arrow();
    const hollow =
      // its hollow, where no light goes, and the ribs of the bone in it
      F(path([[500, 400], ...steps.map(t => at(t, 0.02)), [700, 1200], [500, 1200]]), blend(SHELL.cn, INK, 0.55)) +
      F(
        [0.42, 0.52, 0.62, 0.72, 0.82, 0.92]
          .map(t => stroke([[at(t, 0)[0] - 70, at(t, 0)[1] - 6], [at(t, 0)[0] - 34, at(t, 0)[1] + 5], at(t, 0.02)], 7, { a: 0.1, b: 0.9 }))
          .join(''),
        SHELL.rib || SHELL.cn,
        0.9
      );
    return (
      A.back +
      horn(O, hollow) +
      moss(
        [
          [0.03, 0.96],
          [0.12, 0.99],
          [0.2, 1],
          [0.29, 0.99],
          [0.36, 0.97]
        ],
        38,
        5
      ) +
      moss(
        [
          [0.52, 0.62],
          [0.55, 0.8],
          [0.585, 0.98]
        ],
        22,
        9
      ) +
      moss(
        [
          [0.8, 0.3],
          [0.84, 0.6],
          [0.86, 0.9]
        ],
        24,
        12
      ) +
      A.front +
      snail(at(0.68, 0.62), 19, 0.5) +
      snail(at(0.42, 0.34), 15, -2.2)
    );
  };

  // ---------- shut: he has gone into it. Seen from the side, the front on the left: two eyes in the dark, the claws that hold it closed
  const shut = () => {
    const was = at;
    at = surface(
      line(
        [
          [304, 950],
          [380, 984],
          [480, 1003],
          [590, 1006],
          [700, 994],
          [790, 968],
          [848, 928]
        ],
        12
      ),
      line(
        [
          [286, 926],
          [324, 826],
          [416, 738],
          [536, 692],
          [660, 700],
          [770, 758],
          [844, 842],
          [872, 918]
        ],
        12
      )
    );
    const back = steps.map(t => at(t, 1)),
      low = steps.map(t => at(t, 0)).reverse(),
      O = { P: [...back, ...low], open: null };
    O.open = O.P.map(() => false);
    const A = arrow(at(0.52, 0.84));
    const dark = piece(
      [
        [292, 930, 1],
        [312, 990],
        [360, 1044],
        [470, 1084],
        [600, 1092],
        [740, 1070],
        [830, 1010],
        [862, 930, 1],
        [580, 880]
      ],
      M.GREEN,
      {
        as: 'shell',
        over: F(
          path([
            [200, 800],
            [1000, 800],
            [1000, 1200],
            [200, 1200]
          ]),
          blend(M.GREEN.cn, INK, 0.6)
        ),
        moon: 4,
        warm: 5,
        w: 6
      }
    );
    const eye = ([x, y], z) => {
      const L = [
        [x - 17 * z, y - 6 * z, 1],
        [x - 4 * z, y - 5 * z],
        [x + 15 * z, y + 3 * z, 1],
        [x + 4 * z, y + 9 * z],
        [x - 10 * z, y + 6 * z]
      ];
      return (
        F(flat(L.map(p => [x + (p[0] - x) * 1.5, y + (p[1] - y) * 1.6, ...p.slice(2)])), M.GREEN.cn) +
        F(flat(L), K.EYE.iris) +
        F(
          flat([
            [x - 6 * z, y - 2 * z, 1],
            [x + 6 * z, y + 2 * z, 1],
            [x + 1 * z, y + 6 * z, 1],
            [x - 7 * z, y + 4 * z, 1]
          ]),
          K.EYE.hot
        ) +
        F(
          flat([
            [x + 1.4 * z, y - 9 * z, 1],
            [x + 3 * z, y + 1 * z],
            [x + 0.4 * z, y + 10 * z, 1],
            [x - 2 * z, y + 1 * z]
          ]),
          K.EYE.pit
        )
      );
    };
    const belly = piece(
      [
        [346, 1040, 1],
        [400, 1048],
        [480, 1062],
        [600, 1068],
        [720, 1052],
        [806, 1010, 1],
        [796, 1058],
        [712, 1110],
        [590, 1132],
        [460, 1122],
        [384, 1086]
      ],
      RIM,
      {
        lit: [
          [
            [340, 1036, 1],
            [480, 1060],
            [620, 1066, 1],
            [560, 1086],
            [440, 1078],
            [360, 1056, 1]
          ]
        ],
        shade: [
          [
            [380, 1100, 1],
            [480, 1104],
            [600, 1108],
            [720, 1086],
            [820, 1030, 1],
            [820, 1160, 1],
            [380, 1160, 1]
          ]
        ],
        over: F(
          [
            [430, 1040, 446, 1130],
            [520, 1050, 526, 1140],
            [612, 1052, 610, 1140],
            [700, 1040, 690, 1130],
            [764, 1020, 750, 1110]
          ]
            .map(([a, b, c, d]) =>
              stroke(
                [
                  [a, b],
                  [(a + c) / 2 + 3, (b + d) / 2],
                  [c, d]
                ],
                5,
                { a: 0.5, b: 0.3 }
              )
            )
            .join(''),
          RIM.cn
        ),
        moon: 5,
        warm: 6,
        w: 6
      }
    );
    const claws = [
      [500, 1022, -6],
      [542, 1030, -2],
      [584, 1030, 3],
      [742, 1006, 4],
      [776, 988, 8]
    ]
      .map(([x, y, d], i) =>
        K.digit(
          [
            [x - d, y - 18, 16],
            [x, y + 8, 17],
            [x + d * 0.6, y + 32, 15],
            [x + d, y + 52, 12]
          ],
          { S: M.GREEN, c: 28, hook: i < 3 ? 0.6 : -0.4, seed: i + 2 }
        )
      )
      .join('');
    const h =
      dark +
      eye([366, 1012], 1.05) +
      eye([420, 1026], 1.2) +
      belly +
      claws +
      A.back +
      horn(O) +
      moss(
        [
          [0.2, 0.97],
          [0.3, 1],
          [0.4, 1],
          [0.5, 0.98]
        ],
        34,
        6
      ) +
      A.front +
      snail(at(0.72, 0.6), 19, 0.3) +
      snail(at(0.3, 0.42), 15, 2.6);
    at = was;
    return h;
  };

  // ---------- river weeds: long soft leaves
  const PTS = {
    weedA: [
      [912, 640],
      [930, 760],
      [936, 880],
      [944, 990]
    ],
    weedB: [
      [820, 1060],
      [832, 1140],
      [846, 1220],
      [866, 1300]
    ]
  };
  const weed = n => {
    const P = PTS[n],
      A = K.along(P.map(p => [...p, 1]));
    return (
      n === 'weedA'
        ? [
            [-16, -34, 0.8, 9],
            [18, 30, 0.7, 8],
            [-4, -8, 0.6, 9],
            [4, 6, 1, 10]
          ]
        : [
            [-20, -46, 0.76, 9],
            [16, 26, 0.9, 9],
            [2, -8, 1, 11]
          ]
    )
      .map(([a, b, l, w], i) => {
        const Q = [...Array(8)].map((_, j) => {
          const t = j / 7,
            p = A.at(t * l, 0),
            q = A.at(t * l, 1),
            s = mix(a, b, t) + Math.sin(t * 8 + i * 2) * 7;
          return [p[0] + (q[0] - p[0]) * s, p[1] + (q[1] - p[1]) * s, w * [0.5, 0.9, 1.1, 0.8, 1.1, 0.9, 0.6, 0.06][j]];
        });
        return lock(Q, WEED, {
          root: 1,
          side: 1,
          lit: 0.7,
          strands: [[0, 0.03, 0.95, 2]],
          shine: i % 2 ? [[-0.5, 0.3, 0.5, 2.4]] : [],
          moon: 3,
          warm: 3,
          w: 4.4
        });
      })
      .join('');
  };
  return { shell, shut, weed, PTS };
};
