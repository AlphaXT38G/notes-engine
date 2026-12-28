// Heike's head: the crab. Its back, seen from the front, is the face of an angry warrior, as on the crabs of Dan-no-ura; it wears what is
// left of a helmet: the bowl in ribs, eaten by rust, the neck guard in rows of silk, two gilded horns, one of them broken. Under its
// edge its real eyes, on two short stalks, and the small limbs of its mouth, that hang like a beard and move.
//   helmB: the neck guard, behind; shell: the crab's back; helm: bowl and visor, over its brow; horns (on HAT);
//   face(calm, shout, hurt, closed): the hollows of the painted face with the fire of the sea in them, the stalks, the mouth;
//   crack(1, 2): what the blows have done to the shell.
module.exports = K => {
  const { MAT, F, mix, path, flat, line, ribbon, stroke, piece, knob, grains, claw, vine, metal, barnacles, crack } = K,
    { fire, shrink, shift, oval, along, rnd } = K,
    { SH, IV, LQ, SE, BO, GO, GW, RU, VG, GL, PN, LE } = MAT,
    PI = Math.PI;

  // ---------- the neck guard: two wings of four rows that flare from the temples down to the shoulders. u: down, v: outwards
  const wing = near => (u, v) => {
    const q = Math.pow(u, 1.15),
      a = near ? [mix(640, 632, u), mix(236, 540, u)] : [mix(380, 396, u), mix(240, 536, u)],
      b = near ? [mix(722, 848, q), mix(226, 456, u)] : [mix(306, 204, q), mix(232, 438, u)];
    return [mix(a[0], b[0], v), mix(a[1], b[1], v) + 26 * Math.sin(PI * v) * (0.3 + u)];
  };
  const helmB = () =>
    // the dark inside, behind the shell
    piece(
      [
        [360, 250, 1],
        [500, 214],
        [664, 244, 1],
        [712, 340],
        [690, 470],
        [610, 540],
        [500, 552],
        [400, 536],
        [320, 460],
        [310, 340]
      ],
      { ...LQ, c: LQ.cn },
      { w: 3, moon: 0, warm: 0, as: 'dark' }
    ) +
    K.panel(
      wing(0),
      [SE, SE, SE, BO].map(M => ({ ...M, c: K.blend(M.c, M.co, 0.4), cj: K.blend(M.cj, M.c, 0.5) })),
      {
        cords: 13,
        seed: 4,
        lip: 0.3,
        broken: [
          [3, 0.5, 0.72],
          [1, 0.7, 0.86]
        ],
        piece: { w: 6.4, moon: 8, warm: 6 }
      }
    ) +
    K.panel(
      wing(1),
      [SE, SE, SE, BO].map((M, i) => (i < 3 ? { ...M, c: K.blend(M.c, M.co, 0.3 - i * 0.12) } : M)),
      {
        cords: 16,
        seed: 14,
        lip: 0.3,
        broken: [
          [2, 0.66, 0.8],
          [3, 0.3, 0.4]
        ],
        piece: { w: 6.4, moon: 8, warm: 8 }
      }
    ) +
    // the two leaves turned back at the temples, gilded rim, the clan's butterfly almost gone
    turned([
      [668, 214, 1],
      [702, 190],
      [752, 180, 1],
      [768, 214],
      [758, 258, 1],
      [716, 264],
      [674, 256, 1]
    ]) +
    turned([
      [350, 222, 1],
      [322, 200],
      [284, 196, 1],
      [272, 226],
      [278, 262, 1],
      [316, 266],
      [348, 258, 1]
    ]);
  const turned = L => {
    const [x, y] = K.middle(L); // four nails and a boss
    return (
      piece(L, GW, { w: 5, moon: 5, warm: 5, as: 'metal', lit: [shrink(L, 1, -14, -10)] }) +
      piece(shrink(L, 0.82), LE, {
        w: 2.6,
        moon: 0,
        warm: 0,
        as: 'leather',
        shade: [shift(shrink(L, 0.8), 20, 16)],
        over: grains(
          [
            [x - 22, y - 26, 4],
            [x + 24, y - 24, 4],
            [x + 22, y + 24, 4],
            [x - 22, y + 22, 4],
            [x, y, 7]
          ],
          GO
        )
      })
    );
  };
  // the crest of the lost clan, as we draw it: a moth with raised wings
  const moth = (x, y, k) =>
    [1, -1]
      .map(s =>
        [
          [
            [2, 6, 1],
            [14, -22],
            [40, -34],
            [46, -12],
            [30, 6],
            [10, 10, 1]
          ],
          [
            [4, 12, 1],
            [26, 14],
            [32, 30],
            [16, 34],
            [6, 24, 1]
          ]
        ]
          .map(L => flat(L.map(([u, v, f]) => [x + u * s * k, y + v * k, f || 0])))
          .join('')
      )
      .join('') +
    ribbon([
      [x, y - 6 * k, 1.6 * k],
      [x, y + 14 * k, 4 * k],
      [x, y + 34 * k, 1 * k]
    ]);

  // ---------- the shell
  const EDGE = [
    [372, 262],
    [430, 232],
    [500, 222],
    [584, 230],
    [640, 254],
    [668, 278],
    [744, 262, 1],
    [698, 302],
    [702, 322],
    [784, 330, 1],
    [712, 358],
    [702, 384],
    [762, 416, 1],
    [682, 414],
    [646, 442],
    [614, 458],
    [622, 488, 1],
    [576, 470],
    [540, 480],
    [508, 478],
    [486, 488, 1],
    [464, 478],
    [430, 476],
    [394, 464],
    [368, 486, 1],
    [364, 446],
    [326, 420],
    [254, 428, 1],
    [306, 390],
    [300, 364],
    [226, 344, 1],
    [300, 330],
    [306, 308],
    [264, 270, 1],
    [334, 284]
  ];
  // the bumps of its back, those behind first
  const BUMPS = {
    crown: [
      [420, 262],
      [480, 246],
      [548, 254],
      [566, 280],
      [524, 306],
      [486, 316],
      [450, 306],
      [412, 284]
    ],
    templeL: [
      [330, 296],
      [366, 280],
      [396, 292],
      [380, 312],
      [336, 326]
    ],
    templeR: [
      [600, 266],
      [648, 276],
      [676, 310],
      [664, 326],
      [622, 306]
    ],
    cheekL: [
      [330, 372],
      [358, 392],
      [404, 402],
      [420, 424],
      [404, 446],
      [370, 436],
      [340, 406]
    ],
    cheekR: [
      [572, 402],
      [624, 388],
      [664, 362],
      [662, 396],
      [630, 430],
      [596, 448],
      [566, 434]
    ],
    lipT: [
      [404, 440],
      [440, 420],
      [482, 432],
      [534, 418],
      [582, 440],
      [540, 440],
      [484, 450],
      [440, 442]
    ],
    chin: [
      [424, 468],
      [456, 460],
      [484, 466],
      [520, 458],
      [562, 464],
      [530, 476],
      [486, 482],
      [446, 476]
    ],
    noseL: [
      [440, 398],
      [462, 384],
      [474, 404],
      [462, 420],
      [444, 416]
    ],
    noseR: [
      [502, 404],
      [518, 382],
      [540, 396],
      [534, 416],
      [512, 420]
    ],
    nose: [
      [474, 318],
      [498, 316],
      [506, 352],
      [516, 392],
      [506, 420],
      [486, 428],
      [464, 418],
      [460, 390],
      [470, 350]
    ],
    browL: [
      [322, 330],
      [360, 306],
      [408, 306],
      [446, 328],
      [470, 356],
      [462, 370],
      [430, 362],
      [390, 346],
      [346, 346]
    ],
    browR: [
      [504, 358],
      [530, 326],
      [576, 302],
      [634, 298],
      [672, 322],
      [650, 340],
      [596, 346],
      [548, 364],
      [512, 374]
    ]
  };
  const r0 = rnd(12),
    along_ = (L, n, r) =>
      [...Array(n)].map((_, i) => {
        const Q = line(L),
          q = Q[Math.round(((i + 0.3 + r0() * 0.4) / n) * (Q.length - 1))];
        return [q[0], q[1], r * (0.7 + r0() * 0.6)];
      });
  const inwards = ([x, y], d) => {
    const u = 500 - x,
      v = 356 - y,
      l = Math.hypot(u, v);
    return [x + (u / l) * d, y + (v / l) * d];
  };
  const shell = () =>
    piece(EDGE, SH, {
      as: 'shell',
      w: 6,
      moon: 9,
      warm: 8,
      lit: [
        [
          [300, 300, 1],
          [400, 226, 1],
          [560, 214, 1],
          [520, 300],
          [380, 330],
          [350, 420, 1],
          [290, 380, 1]
        ]
      ],
      shade: [
        [
          [600, 210, 1],
          [650, 330],
          [600, 410],
          [520, 452],
          [400, 456, 1],
          [400, 500, 1],
          [620, 500, 1],
          [730, 380, 1],
          [700, 240, 1]
        ],
        // round the painted face
        [
          [330, 344],
          [380, 344],
          [440, 364],
          [470, 330],
          [482, 312],
          [502, 316],
          [512, 366],
          [560, 356],
          [660, 334],
          [640, 380],
          [570, 398],
          [540, 420],
          [480, 432],
          [430, 418],
          [380, 396],
          [336, 366]
        ]
      ],
      over:
        Object.entries(BUMPS)
          .map(([n, L]) => knob(L, SH, { nose: 1.3, browL: 1.5, browR: 1.5, chin: 0.7, lipT: 0.9, crown: 0.9 }[n] || 1, { n }))
          .join('') +
        // the rim of the shell, pale, beaded: it parts the crab from the iron it wears
        F(ribbon([...line(EDGE), EDGE[0]].map(p => [...inwards(p, 7), 3.4])), SH.cl, 0.75) +
        F(ribbon([...line(EDGE), EDGE[0]].map(p => [...inwards(p, 13), 2.2])), SH.cn, 0.7) +
        // the wrinkles of anger, between the brows and on the crown
        F(
          [
            [
              [470, 336],
              [474, 318],
              [468, 300]
            ],
            [
              [502, 338],
              [500, 318],
              [508, 300]
            ],
            [
              [430, 290],
              [470, 282],
              [486, 294]
            ],
            [
              [556, 288],
              [516, 282],
              [496, 294]
            ],
            [
              [420, 408],
              [424, 430],
              [412, 448]
            ],
            [
              [556, 404],
              [560, 430],
              [576, 448]
            ]
          ]
            .map(L => stroke(L, 4.4, { a: 0.2, b: 0.1 }))
            .join(''),
          SH.cn
        ) +
        // the line of the mouth, its corners down, and the grains of the edge, that make its teeth
        F(
          stroke(
            [
              [392, 462],
              [412, 448],
              [446, 446],
              [484, 456],
              [534, 444],
              [576, 446],
              [604, 458]
            ],
            9,
            { a: 0.3, b: 0.2 }
          ),
          SH.cn
        ) +
        grains(
          [
            ...along_(
              [
                [404, 462],
                [446, 456],
                [484, 464],
                [534, 454],
                [590, 460]
              ],
              11,
              5.4
            ),
            ...along_(
              [
                [326, 300],
                [320, 340],
                [332, 380],
                [362, 432]
              ],
              7,
              5
            ),
            ...along_(
              [
                [660, 280],
                [690, 330],
                [668, 384],
                [628, 436]
              ],
              8,
              5
            ),
            ...along_(
              [
                [440, 256],
                [500, 244],
                [580, 252]
              ],
              7,
              4.4
            )
          ],
          SH
        )
    });

  // ---------- the bowl of the helmet
  const top = [512, 128];
  const helm = () => {
    const O = [
        [350, 262, 1],
        [356, 212],
        [392, 164],
        [450, 134],
        [512, 124],
        [580, 132],
        [642, 164],
        [678, 212],
        [688, 262, 1],
        [600, 244],
        [512, 238],
        [420, 246]
      ],
      foot = t => [mix(346, 692, t), 262 - 24 * Math.sin(PI * t)],
      ribs = [0.1, 0.2, 0.31, 0.43, 0.56, 0.69, 0.8, 0.9];
    const rib = (t, dx = 0) => {
      const f = foot(t),
        k = (t - 0.47) * 2;
      return [
        [top[0] + dx + k * 14, top[1] + 4],
        [mix(top[0], f[0], 0.62 + 0.14 * Math.abs(k)) + dx, mix(top[1], f[1], 0.3)],
        [mix(top[0], f[0], 0.93 + 0.05 * Math.abs(k)) + dx, mix(top[1], f[1], 0.66)],
        [f[0] + dx, f[1] + 6]
      ];
    };
    const bowl = piece(O, RU, {
      as: 'metal',
      w: 5.6,
      moon: 8,
      warm: 8,
      lit: [
        [
          [340, 262, 1],
          [350, 190],
          [430, 124, 1],
          [500, 120, 1],
          [440, 170],
          [410, 262, 1]
        ]
      ],
      shade: [
        [
          [560, 110, 1],
          [600, 180],
          [604, 262, 1],
          [710, 270, 1],
          [700, 160, 1]
        ]
      ],
      bright: [
        [
          [388, 214],
          [402, 184],
          [430, 162],
          [414, 196],
          [402, 236]
        ]
      ],
      over:
        // rust has gone through it
        [
          [
            [592, 176],
            [616, 170],
            [634, 188],
            [626, 208],
            [602, 212],
            [586, 196]
          ],
          [
            [556, 152],
            [570, 148],
            [576, 160],
            [562, 166]
          ],
          [
            [420, 208],
            [432, 202],
            [438, 216],
            [426, 224]
          ]
        ]
          .map(L => F(flat(shrink(L, 1.3)), RU.cj, 0.8) + F(flat(L), LQ.cn) + F(flat(shift(shrink(L, 0.7), 4, 5)), RU.co))
          .join('') +
        F(ribs.map(t => ribbon(line(rib(t, 3)).map(p => [p[0], p[1], 3]))).join(''), RU.cn) +
        F(ribs.map(t => ribbon(line(rib(t)).map(p => [p[0], p[1], 2.2]))).join(''), GW.cj, 0.92) +
        F(
          ribs
            .flatMap(t => line(rib(t + 0.055)).filter((_, i) => i % 7 === 3))
            .map(p => flat(oval(p[0], p[1], 3.4, 3.2, 0, 6)))
            .join(''),
          RU.cl,
          0.8
        ) +
        // verdigris runs down from the crown
        F(
          [
            [470, 134, 210, 7],
            [530, 130, 224, 8],
            [548, 134, 184, 5],
            [492, 130, 176, 5]
          ]
            .map(([x, y, z, w]) =>
              ribbon([
                [x, y, w],
                [x - 4, mix(y, z, 0.5), w * 0.8],
                [x - 7, z, 0.6]
              ])
            )
            .join(''),
          VG.c,
          0.7
        )
    });
    const crown =
      metal(oval(top[0], top[1] - 2, 26, 12), GO, { w: 4.2, moon: 3, warm: 3 }) + F(flat(oval(top[0], top[1] - 4, 12, 5)), LQ.cn);
    // the visor, black leather rimmed with gold, that throws its shadow on the brow
    const V = [
      [338, 272, 1],
      [350, 248],
      [420, 234],
      [512, 226],
      [606, 232],
      [686, 246],
      [702, 272, 1],
      [640, 270],
      [570, 262],
      [512, 262],
      [440, 266],
      [392, 274]
    ];
    const visor =
      F(
        flat([
          [350, 268, 1],
          [510, 252, 1],
          [690, 268, 1],
          [640, 288],
          [512, 280],
          [390, 292]
        ]),
        SH.cn,
        0.7
      ) +
      piece(V, LQ, {
        as: 'metal',
        w: 5,
        moon: 5,
        warm: 5,
        lit: [
          [
            [330, 280, 1],
            [350, 240, 1],
            [470, 226, 1],
            [460, 250],
            [400, 262, 1]
          ]
        ],
        over:
          F(
            ribbon(
              line([
                [344, 270],
                [392, 266],
                [440, 259],
                [512, 255],
                [570, 255],
                [640, 262],
                [698, 268]
              ]).map(p => [p[0], p[1], 3.4])
            ),
            GO.c
          ) +
          F(
            ribbon(
              line([
                [344, 268],
                [392, 264],
                [440, 257],
                [512, 253],
                [560, 253]
              ]).map(p => [p[0], p[1], 1.3])
            ),
            GO.cl
          )
      });
    return (
      bowl +
      crown +
      visor +
      barnacles([
        [640, 226, 15],
        [662, 240, 12],
        [648, 206, 9],
        [622, 236, 9],
        [372, 236, 11],
        [384, 252, 8]
      ])
    );
  };

  // ---------- the horns, and the gilded disc they are held by
  const horns = () => {
    const far = [
        [470, 238, 8],
        [430, 218, 15],
        [386, 176, 18],
        [354, 124, 17],
        [342, 82, 12]
      ],
      near = [
        [496, 238, 8],
        [552, 224, 16],
        [620, 184, 21],
        [674, 124, 20],
        [702, 62, 12],
        [706, 26, 1]
      ];
    const horn = (P, broken) => {
      const A = along(P),
        s = K.facing(A)(0.6) > 0 ? 1 : -1,
        l = A.side(0, 1, -1),
        r = A.side(0, 1, 1).reverse(),
        end = broken ? [A.at(1.0, -0.5), A.at(0.965, -0.1), A.at(1, 0.3), A.at(0.95, 0.7)] : [],
        O = [...l, ...end, ...r];
      return piece({ P: O, open: O.map(() => false) }, GO, {
        as: 'gold',
        w: 5.4,
        moon: 6,
        warm: 6,
        lit: [A.strip(0, 1, s * -1.1, s * -0.1)],
        shade: [A.strip(0, 1, s * 0.42, s * 1.1)],
        bright: [
          A.strip(
            0.24,
            0.84,
            t => s * (-0.62 - 0.12 * Math.sin(PI * t)),
            t => s * (-0.62 + 0.14 * Math.sin(PI * t))
          )
        ],
        over:
          F(A.thin(s * 0.16, 0.03, 0.97, 2.6), GO.cn) +
          // where the gold is gone: the wood, and rust at the nails
          F(
            [
              [0.36, 0.3, 0.05],
              [0.62, 0.55, 0.07],
              [0.8, 0.1, 0.04]
            ]
              .map(([t, k, d]) =>
                path([A.at(t - d, k - 0.2), A.at(t - d * 0.3, k + 0.4), A.at(t + d * 0.8, k + 0.5), A.at(t + d, k - 0.1), A.at(t, k - 0.4)])
              )
              .join(''),
            GW.co,
            0.75
          )
      });
    };
    return (
      horn(far, 1) +
      horn(near) +
      metal(oval(483, 238, 29, 29, 0, 12), GO, { w: 5, moon: 4, warm: 4 }) +
      piece(oval(483, 238, 19, 19, 0, 12), RU, { w: 3, moon: 0, warm: 2, as: 'metal', over: F(moth(483, 234, 0.42), GO.cj) })
    );
  };

  // ---------- the hollows of the face, the eyes, the mouth
  const HOLE = {
    L: [
      [348, 352, 1],
      [392, 352],
      [434, 368],
      [456, 388, 1],
      [424, 392],
      [382, 380]
    ],
    R: [
      [522, 390, 1],
      [548, 370],
      [598, 352],
      [652, 346, 1],
      [628, 374],
      [576, 390]
    ]
  };
  const hollow = (L, f) => {
    // calm: a thread of fire at the bottom of the groove
    const g = { calm: [0.7, 0.3], shout: [0.98, 0.9], hurt: [0.4, 0.3], closed: 0 }[f],
      [x, y] = K.middle(L),
      a = L === HOLE.L ? 0.3 : -0.26,
      deep =
        g &&
        L.map(p => {
          const u = (p[0] - x) * Math.cos(a) + (p[1] - y) * Math.sin(a),
            v = (p[1] - y) * Math.cos(a) - (p[0] - x) * Math.sin(a);
          return [x + g[0] * u * Math.cos(a) - g[1] * v * Math.sin(a), y + 2 + g[0] * u * Math.sin(a) + g[1] * v * Math.cos(a), p[2]];
        });
    return (
      F(flat(shrink(L, 1.14)), SH.cn) +
      F(flat(L), LQ.cn) +
      (g ? fire(deep, f === 'shout' ? 1.6 : 0.5) : '') +
      F(stroke([L[0], L[1], L[2], L[3]], 5, { a: 0.3, b: 0.3 }), SH.cn)
    );
  };
  // an eye on its stalk: from the edge of the shell to the ball
  const eye = (P, r, f) => {
    const [x, y] = P[P.length - 1];
    return (
      vine(P, SH, { grain: 0, w: 4, moon: 3, warm: 3, fine: 1, root: 1 }) +
      piece(oval(x, y, r, r * 1.08), IV, {
        w: 4,
        moon: 3,
        warm: 3,
        as: 'eye',
        lit: [oval(x - r * 0.3, y - r * 0.3, r * 0.6, r * 0.6)],
        over:
          f === 'closed'
            ? ''
            : F(flat(oval(x - r * 0.1, y + r * 0.06, r * 0.62, r * 0.66)), GL.co) +
              F(flat(oval(x - r * 0.14, y + r * 0.02, r * 0.4, r * 0.44)), GL.c) +
              F(flat(oval(x - r * 0.16, y, r * 0.14, r * 0.4)), LQ.cn),
        top: F(flat(oval(x - r * 0.38, y - r * 0.4, r * 0.26, r * 0.22)), '#ffffff')
      })
    );
  };
  // the small limbs of the mouth: a pair of plates with hair, and jointed whiskers
  const mouth = f => {
    const w = { calm: 0, shout: 1, hurt: 0.5, closed: -0.4 }[f],
      l = f === 'closed' ? 0.8 : 1;
    const palp = (x, y, a, n, k, M) => {
      // a: the way it hangs (degrees, 90 down), n: its length, k: which side it bends to
      const P = [],
        t = ((a + w * k * -34) * PI) / 180;
      for (let i = 0; i <= 4; i++) {
        const q = i / 4,
          b = t + k * (0.75 - 1.25 * q * q) * (f === 'shout' ? 1.2 : 0.8) * q;
        P.push([x + Math.cos(b) * n * l * q, y + Math.sin(b) * n * l * q, [10, 10.5, 8.6, 6, 0.8][i]]);
      }
      return claw(P, M, { tip: 0.62, w: 4, moon: 3, warm: 3 });
    };
    const plate = (x, k) => {
      const d = w * 13 * k,
        P = [
          [x, 474, 12],
          [x + 2 * k + d * 0.4, 500, 15],
          [x + 1 * k + d, 528, 12],
          [x - 3 * k + d * 1.2, 552 - Math.abs(d) * 0.4, 6],
          [x - 6 * k + d * 1.1, 566 - Math.abs(d) * 0.5, 1]
        ];
      const A = along(P),
        hair = [...Array(9)].map((_, i) => {
          const q = A.at(0.24 + i * 0.09, k * -0.9);
          return ribbon([
            [q[0], q[1], 1.8],
            [q[0] - k * 5, q[1] + 11, 1.5],
            [q[0] - k * 6, q[1] + 24, 0.3]
          ]);
        });
      return F(hair.join(''), LQ.cn) + claw(P, SH, { tip: 0.74, w: 4.4, moon: 3, warm: 3 });
    };
    const maw =
      f === 'shout'
        ? piece(
            [
              [440, 474, 1],
              [488, 482],
              [544, 474, 1],
              [534, 512],
              [492, 530],
              [450, 512]
            ],
            { ...LQ, c: LQ.cn },
            { w: 3.4, moon: 0, warm: 0, as: 'dark', over: fire(oval(492, 502, 20, 15), 1) }
          )
        : '';
    return (
      palp(440, 466, 98, 100, 1, PN) +
      palp(558, 462, 82, 104, -1, PN) +
      maw +
      palp(446, 474, 96, 92, 1, SH) +
      palp(544, 470, 84, 96, -1, SH) +
      plate(474, -1) +
      plate(512, 1)
    );
  };
  const face = f => {
    const e = {
      calm: [
        [424, 446, 12],
        [404, 474, 11],
        [388, 504, 10]
      ],
      shout: [
        [420, 446, 12],
        [380, 478, 11],
        [338, 494, 10]
      ],
      hurt: [
        [424, 450, 12],
        [414, 486, 11],
        [394, 528, 10]
      ],
      closed: [
        [424, 448, 11],
        [410, 468, 10],
        [402, 482, 10]
      ]
    }[f];
    const e2 = {
      calm: [
        [580, 442, 12],
        [604, 470, 11],
        [622, 500, 10]
      ],
      shout: [
        [584, 442, 12],
        [628, 472, 11],
        [672, 486, 10]
      ],
      hurt: [
        [580, 446, 12],
        [592, 482, 11],
        [614, 524, 10]
      ],
      closed: [
        [580, 444, 11],
        [596, 464, 10],
        [606, 478, 10]
      ]
    }[f];
    const r = { calm: 23, shout: 26, hurt: 21, closed: 15 }[f];
    const wound =
      f === 'hurt'
        ? crack(
            [
              [
                [590, 262, 1],
                [574, 292, 3.4],
                [586, 318, 3],
                [566, 344, 3.4]
              ],
              [
                [586, 318, 2.4],
                [612, 330, 2],
                [626, 324, 0.6]
              ]
            ],
            { lit: 1 }
          )
        : '';
    return hollow(HOLE.L, f) + hollow(HOLE.R, f) + wound + mouth(f) + eye(e, r, f) + eye(e2, r, f);
  };
  // ---------- the shell that has taken a blow, then two: the fire of the sea is seen through it
  const cracks = [
    [
      [
        [398, 240, 1],
        [412, 276, 4],
        [396, 304, 4.6],
        [414, 330, 4]
      ],
      [
        [396, 304, 3],
        [368, 312, 2.6],
        [344, 306, 0.8]
      ],
      [
        [414, 330, 3],
        [440, 336, 2.4],
        [452, 330, 0.6]
      ]
    ],
    [
      [
        [634, 256, 1],
        [606, 292, 5],
        [620, 332, 5.4],
        [586, 380, 5.6],
        [596, 420, 4.4],
        [570, 462, 3]
      ],
      [
        [606, 292, 3.4],
        [572, 296, 3],
        [548, 284, 0.8]
      ],
      [
        [586, 380, 3.4],
        [556, 392, 3],
        [534, 384, 2.4],
        [510, 396, 0.7]
      ],
      [
        [620, 332, 3],
        [654, 346, 2.6],
        [682, 340, 0.8]
      ]
    ]
  ];
  return {
    helmB,
    shell,
    helm,
    horns,
    face,
    moth,
    crack: n => crack(cracks[n - 1], { lit: 1 })
  };
};
Object.assign(module.exports, { NECK: [530, 486], SIZE: 0.78 }); // drawn larger than he is: heike-front34.js brings it to his neck
